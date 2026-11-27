const path = require('node:path');
const express = require('express');
const { MongoClient } = require('mongodb');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const projectRoot = path.resolve(__dirname, '..');
const app = express();
const port = Number(process.env.PORT) || 3000;

async function start() {
    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI is missing. Set it in backend/.env before starting the server.');
    }

    const client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    const database = client.db(process.env.MONGODB_DB || 'haritaki');

    app.get('/api/health', async (request, response) => {
        try {
            await database.command({ ping: 1 });
            response.json({ status: 'ok', database: database.databaseName });
        } catch (error) {
            console.error('MongoDB health check failed:', error);
            response.status(503).json({ error: 'MongoDB is unavailable.' });
        }
    });

    app.get('/api/hospitals', async (request, response) => {
        try {
            const hospitals = await database.collection('hospitals')
                .find({}, { projection: { _id: 0 } })
                .sort({ id: 1 })
                .toArray();
            response.json(hospitals);
        } catch (error) {
            console.error('Could not load hospitals:', error);
            response.status(500).json({ error: 'Could not load hospital data.' });
        }
    });

    app.get('/api/medicines', async (request, response) => {
        try {
            const medicines = await database.collection('medicines')
                .find({}, { projection: { _id: 0 } })
                .sort({ id: 1 })
                .toArray();
            response.json(medicines);
        } catch (error) {
            console.error('Could not load medicines:', error);
            response.status(500).json({ error: 'Could not load medicine data.' });
        }
    });

    app.get('/', (request, response) => {
        response.sendFile(path.join(projectRoot, 'index.html'));
    });
    app.use('/static', express.static(path.join(projectRoot, 'static')));
    app.use('/templates', express.static(path.join(projectRoot, 'templates')));

    const server = app.listen(port, '127.0.0.1', () => {
        console.log(`Haritaki backend listening at http://localhost:${port}`);
        console.log(`Connected to MongoDB database "${database.databaseName}".`);
    });

    const shutdown = async () => {
        server.close(async () => {
            await client.close();
            process.exit(0);
        });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
}

start().catch((error) => {
    console.error('Backend startup failed:', error.message);
    process.exitCode = 1;
});
