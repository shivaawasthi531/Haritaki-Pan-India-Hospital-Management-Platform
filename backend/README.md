# Haritaki MongoDB backend

The backend imports the existing CSV files without changing them, provides read-only API endpoints, and serves the existing frontend. The project-local MongoDB data files are stored in the root `db` folder.

## Run locally

1. Install backend dependencies from this folder with `npm install`.
2. Open a PowerShell window in this folder and run `.\start-mongodb.ps1`. Leave this window open while using the app. It starts MongoDB on `127.0.0.1:27018` with the root `db` folder as its data path.
3. In another PowerShell window in this folder, run `npm start`.
4. Open `http://localhost:3000`.

The project-local MongoDB instance contains a copy of the `haritaki` database from the existing MongoDB service. The existing Windows service on port `27017` was left untouched.

To re-import or update the CSV data, run `npm run import:csv` from this folder. The importer reads `static/hospitals.csv` and `static/medicines.csv` from the project root and upserts records; it does not delete database records absent from a CSV.

## API

- `GET /api/health` checks the MongoDB connection.
- `GET /api/hospitals` returns hospital records.
- `GET /api/medicines` returns medicine records.

Keep the MongoDB connection string in `backend/.env`; do not put it in frontend files or commit it. For MongoDB Atlas, set `MONGODB_URI` to your Atlas URI and do not start the project-local MongoDB process.
