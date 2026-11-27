const fs = require('node:fs/promises');
const path = require('node:path');
const { parse } = require('csv-parse/sync');
const { MongoClient } = require('mongodb');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const projectRoot = path.resolve(__dirname, '..');

function readCsv(filePath) {
    return fs.readFile(filePath, 'utf8').then((contents) => parse(contents, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
        bom: true
    }));
}

function splitPipeList(value) {
    return value ? value.split('|').map((item) => item.trim()).filter(Boolean) : [];
}

function mapHospital(row) {
    return {
        id: Number(row.id),
        name: row.name,
        city: row.city,
        bed_capacity: Number(row.bed_capacity),
        icu_seats: Number(row.icu_seats),
        ayushman_enabled: row.ayushman_enabled,
        facilities: splitPipeList(row.facilities),
        rating: Number(row.rating),
        contact: row.contact,
        address: row.address
    };
}

function mapMedicine(row, index) {
    return {
        id: index + 1,
        name: row.name,
        generic_name: row.generic_name,
        type: row.type,
        dosage: row.dosage,
        manufacturer: row.manufacturer,
        composition: row.composition,
        prescription_required: row.prescription_required.toLowerCase() === 'true',
        usage: row.usage,
        precautions: row.precautions,
        common_side_effects: splitPipeList(row.common_side_effects),
        serious_side_effects: splitPipeList(row.serious_side_effects)
    };
}

async function upsertRecords(collection, records, keyFields) {
    if (records.length === 0) {
        throw new Error(`No records found for collection "${collection.collectionName}".`);
    }

    await collection.createIndex(
        Object.fromEntries(keyFields.map((field) => [field, 1])),
        { unique: true }
    );

    const operations = records.map((record) => {
        const filter = Object.fromEntries(keyFields.map((field) => [field, record[field]]));
        return {
            updateOne: {
                filter,
                update: { $set: record },
                upsert: true
            }
        };
    });

    return collection.bulkWrite(operations, { ordered: true });
}

async function main() {
    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI is missing. Set it in backend/.env before importing.');
    }

    const [hospitalRows, medicineRows] = await Promise.all([
        readCsv(path.join(projectRoot, 'static', 'hospitals.csv')),
        readCsv(path.join(projectRoot, 'static', 'medicines.csv'))
    ]);

    const hospitals = hospitalRows.map(mapHospital);
    const medicines = medicineRows.map(mapMedicine);
    const client = new MongoClient(process.env.MONGODB_URI);

    try {
        await client.connect();
        const database = client.db(process.env.MONGODB_DB || 'haritaki');
        const hospitalResult = await upsertRecords(
            database.collection('hospitals'),
            hospitals,
            ['id']
        );
        const medicineResult = await upsertRecords(
            database.collection('medicines'),
            medicines,
            ['name', 'generic_name', 'dosage', 'manufacturer']
        );

        console.log(`Hospitals: ${hospitals.length} CSV rows; ${hospitalResult.upsertedCount} inserted, ${hospitalResult.modifiedCount} updated.`);
        console.log(`Medicines: ${medicines.length} CSV rows; ${medicineResult.upsertedCount} inserted, ${medicineResult.modifiedCount} updated.`);
    } finally {
        await client.close();
    }
}

main().catch((error) => {
    console.error('CSV import failed:', error.message);
    process.exitCode = 1;
});
