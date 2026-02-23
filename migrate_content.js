const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'clubs.db');
const db = new Database(dbPath);

console.log('Migrating database for Events and Documents...');

// Create Events table
db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    club_name TEXT,
    location TEXT,
    event_date DATETIME,
    time TEXT
  )
`);

// Create Documents table
db.exec(`
  CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    type TEXT,
    size TEXT,
    url TEXT
  )
`);

// Seed initial data if empty
const eventsCount = db.prepare('SELECT count(*) as count FROM events').get().count;
if (eventsCount === 0) {
    const insertEvent = db.prepare('INSERT INTO events (title, club_name, location, event_date, time) VALUES (?, ?, ?, ?, ?)');
    insertEvent.run('Yapay Zeka Zirvesi', 'Yazılım ve İnovasyon Kulübü', 'Kongre Merkezi', '2025-12-25', '14:00');
    insertEvent.run('Kariyer Günleri', 'İşletme Kulübü', 'İİBF Konferans Salonu', '2025-12-28', '10:00');
    insertEvent.run('Doğa Yürüyüşü', 'Gezi ve Kampçılık Kulübü', 'Kampüs Önü', '2026-01-05', '08:00');
    insertEvent.run('Start-Up Fikir Yarışması', 'Girişimcilik Kulübü', 'Mühendislik Fakültesi', '2026-01-12', '13:00');
    console.log('Seeded events.');
}

const docsCount = db.prepare('SELECT count(*) as count FROM documents').get().count;
if (docsCount === 0) {
    const insertDoc = db.prepare('INSERT INTO documents (title, type, size, url) VALUES (?, ?, ?, ?)');
    insertDoc.run('Kulüp Kuruluş Başvuru Formu', 'PDF', '245 KB', '#');
    insertDoc.run('Etkinlik İzin Talep Dilekçesi', 'DOCX', '1.2 MB', '#');
    insertDoc.run('Kulüp Tüzüğü Örneği', 'PDF', '180 KB', '#');
    insertDoc.run('Yönetim Kurulu Karar Defteri Şablonu', 'EXCEL', '56 KB', '#');
    insertDoc.run('Sponsorluk Sözleşmesi Taslağı', 'DOCX', '420 KB', '#');
    console.log('Seeded documents.');
}

console.log('Migration complete.');
