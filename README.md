# smart-farmer-marketplace

A full-stack Farmer Marketplace Management System built with Node.js, Express, and a local JSON database backend for crop management, farmer onboarding, inventory tracking, and buyer connectivity.

## Repository Structure

- `backend/` — Express server, API routes, controllers, and local JSON database initialization.
- `frontend/` — HTML, CSS, and JavaScript files for the user interface.
- `database/` — Local JSON data store and optional SQL schema.
- `package.json` — Root wrapper for installing and running the backend.
- `start.bat` — Windows launcher script for installation, DB setup, and startup.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

   This runs `npm install` inside `backend/` automatically.

2. Initialize the database:

   ```bash
   npm run init-db
   ```

   The app uses a local JSON database at `database/data.json`.

3. Start the backend server:

   ```bash
   npm start
   ```

4. Open the frontend by navigating to `frontend/index.html` in your browser, or run the `start.bat` file on Windows to automate the setup.

## Backend Commands

- `npm run init-db` — initialize the JSON database.
- `npm start` — run the backend server.

## Notes

- Default admin credentials are stored in the initialized JSON database.
- The backend runs on Node.js and uses `express`, `cors`, and `dotenv`.

## License

This project is licensed under the MIT License. See `LICENSE` for details.

