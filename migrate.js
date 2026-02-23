const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'clubs.db');
const db = new Database(dbPath);

console.log('Migrating database at', dbPath);

// Add category column
try {
    db.exec("ALTER TABLE clubs ADD COLUMN category TEXT DEFAULT 'Genel';");
    console.log("Added category column.");
} catch (e) {
    console.log("Category column likely exists.");
}

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user'
  );
`);

// Add default categories to sample clubs
const updateCat = db.prepare('UPDATE clubs SET category = ? WHERE name LIKE ?');

const updates = [
    { cat: 'Spor', like: '%Spor%' },
    { cat: 'Spor', like: '%Okçuluk%' },
    { cat: 'Spor', like: '%Kayak%' },
    { cat: 'Kültür', like: '%Edebiyat%' },
    { cat: 'Kültür', like: '%Tiyatro%' },
    { cat: 'Kültür', like: '%Müzik%' },
    { cat: 'Bilim', like: '%Bilim%' },
    { cat: 'Bilim', like: '%Bilişim%' },
    { cat: 'Bilim', like: '%IEEE%' },
    { cat: 'Mesleki', like: '%İnşaat%' },
    { cat: 'Mesleki', like: '%Mimarlık%' },
    { cat: 'Mesleki', like: '%Hukuk%' },
    { cat: 'Mesleki', like: '%Psikoloji%' },
    { cat: 'Sosyal Sorumluluk', like: '%Kızılay%' },
    { cat: 'Sosyal Sorumluluk', like: '%Lösev%' },
    { cat: 'Sosyal Sorumluluk', like: '%Tema%' },
];

updates.forEach(u => {
    updateCat.run(u.cat, u.like);
});

console.log('Database migration finished!');
