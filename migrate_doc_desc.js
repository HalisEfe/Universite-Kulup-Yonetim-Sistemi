const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'clubs.db');
const db = new Database(dbPath);

console.log('Migrating database for Document Descriptions...');

try {
    // Add description column to documents table
    db.exec("ALTER TABLE documents ADD COLUMN description TEXT;");
    console.log("Added description column to documents.");
} catch (e) {
    console.log("Description column likely exists or error: " + e.message);
}

console.log('Migration complete.');
