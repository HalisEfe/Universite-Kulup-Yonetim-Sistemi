const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'clubs.db');
const db = new Database(dbPath);

console.log('Migrating database for Membership Status...');

try {
    // Add status column with default 'approved' for existing members so we don't break current data
    db.exec("ALTER TABLE members ADD COLUMN status TEXT DEFAULT 'approved';");
    console.log("Added status column.");
} catch (e) {
    console.log("Status column likely exists.");
}

// Recalculate member counts just to be safe
const clubs = db.prepare('SELECT id FROM clubs').all();
const countStmt = db.prepare("SELECT COUNT(*) as count FROM members WHERE club_id = ? AND status = 'approved'");
const updateStmt = db.prepare('UPDATE clubs SET member_count = ? WHERE id = ?');

for (const club of clubs) {
    const { count } = countStmt.get(club.id);
    updateStmt.run(count, club.id);
}

console.log('Member counts recalculated.');
