const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'clubs.db');
const db = new Database(dbPath);

console.log('Migrating database for Event Club ID...');

try {
    // Add club_id column to events table
    db.exec("ALTER TABLE events ADD COLUMN club_id INTEGER;");
    console.log("Added club_id column to events.");
} catch (e) {
    console.log("club_id column in events likely exists or error: " + e.message);
}

console.log('Migration complete.');
