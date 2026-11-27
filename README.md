<div align="center">

# HARITAKI
### Pan-India Hospital Management Platform

```text
                         __________________________
                        /  HOSPITALS  |  MEDICINES /|
                       /  SEARCH      |  TRACKING / |
                      +--------------------------+  |
                      |  FRONTEND    |  MONGODB   |  |
                      |  CARE TOOLS  |  API       | /
                      +--------------------------+/
```

**Find healthcare facilities. Explore medicine information. Manage medicine reminders.**

</div>

---

## What it does

- Browse and filter hospital listings by city and specialty.
- View hospital capacity, facilities, ratings, and contact information.
- Explore medicine information with the medicine scanner.
- Track medicine expiry dates and reminders.
- Load hospital and medicine reference data from MongoDB through the backend API.

## Technology

| Layer | Tools |
| --- | --- |
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express |
| Database | MongoDB |
| Scanner | Tesseract.js |

## Run locally

1. Install Node.js and MongoDB.
2. Open PowerShell in `backend` and install the backend packages:

   ```powershell
   npm install
   ```

3. In that PowerShell window, start the project-local MongoDB instance:

   ```powershell
   .\start-mongodb.ps1
   ```

   Leave this window open while using the app.

4. Open a second PowerShell window in `backend` and start the web server:

   ```powershell
   npm start
   ```

5. Visit [http://localhost:3000](http://localhost:3000).

The project-local MongoDB instance stores its data in `db`. To import or update the CSV reference data, run `npm run import:csv` from `backend`.

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check the backend and MongoDB connection |
| `GET` | `/api/hospitals` | Read hospital records |
| `GET` | `/api/medicines` | Read medicine records |

## Project layout

```text
backend/    API server, CSV importer, and MongoDB startup instructions
db/         Project-local MongoDB data directory
static/     Frontend assets and hospital/medicine CSV source files
templates/  Login, verifier, expiry, and reminder pages
```

## Configuration

MongoDB settings live in `backend/.env`. Keep real connection strings out of frontend files and version control. See [backend/README.md](backend/README.md) for setup details and MongoDB Atlas configuration.
