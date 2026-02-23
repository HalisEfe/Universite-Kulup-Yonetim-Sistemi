const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'clubs.db');
const db = new Database(dbPath);

console.log('Migrating database for Event Descriptions...');

try {
    // Add description column to events table
    db.exec("ALTER TABLE events ADD COLUMN description TEXT;");
    console.log("Added description column to events.");
} catch (e) {
    console.log("Description column in events likely exists or error: " + e.message);
}

console.log('Migration complete.');
