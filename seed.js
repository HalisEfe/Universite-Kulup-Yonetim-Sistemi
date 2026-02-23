const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'clubs.db');
const db = new Database(dbPath);

console.log('Seeding database at', dbPath);

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS clubs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    advisor TEXT DEFAULT 'Danışman Belirtilmedi',
    description TEXT,
    member_count INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    student_id TEXT,
    phone TEXT,
    club_id INTEGER,
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(club_id) REFERENCES clubs(id)
  );

  CREATE TABLE IF NOT EXISTS announcements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    club_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(club_id) REFERENCES clubs(id)
  );
`);

const rawClubs = [
    "Akademik Kariyer Kulübü",
    "Atatürkçü Gençlik Kulübü",
    "Araştırma ve Geliştirme Kulübü",
    "Avrasya Kulübü",
    "Bilim, Kültür ve Sanat Kulübü",
    "Bilişim ve Bilgisayar Kulübü",
    "Dans Kulübü",
    "Edebiyat Kulübü",
    "Engelsiz Yaşam Kulübü",
    "Ekonomi Kulübü",
    "Oyun Kulübü",
    "Etik Kulübü",
    "Fizyoterapi ve Farkındalık Kulübü",
    "Fotoğrafçılık Kulübü",
    "Geleneksel Atlı Okçuluk Kulübü",
    "Genç Tema Kulübü",
    "Psikoloji Kulübü",
    "Genç Girişimciler Kulübü",
    "Genç Kalite Kulübü",
    "Gençlik Kulübü",
    "Güzel Sanatlar Kulübü",
    "Havacılık Kulübü",
    "Hayvan Hakları Ve Doğayı Koruma Kulübü",
    "İç Mimarlık Kulübü",
    "İdeal Gençlik Kulübü",
    "IEEE NNY Kulübü",
    "İşletme ve Girişim Kulübü",
    "İş ve Kariyer Kulübü",
    "Kadın Araştırmaları Kulübü",
    "Kampüs Erasmus Kulübü",
    "Kayak Kulübü",
    "Kızılay Gençlik Kulübü",
    "Lösev Topluluğu",
    "Müzik Kulübü",
    "Mimarlık ve Tasarım Kulübü"
];

function slugify(text) {
    const trMap = {
        'ç': 'c', 'Ç': 'c',
        'ğ': 'g', 'Ğ': 'g',
        'ş': 's', 'Ş': 's',
        'ü': 'u', 'Ü': 'u',
        'ı': 'i', 'İ': 'i',
        'ö': 'o', 'Ö': 'o'
    };
    return text.split('').map(c => trMap[c] || c).join('').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

const insertStmt = db.prepare('INSERT OR IGNORE INTO clubs (name, slug, description) VALUES (?, ?, ?)');
const announceStmt = db.prepare('INSERT INTO announcements (title, content, club_id) VALUES (?, ?, ?)');

const getClubId = db.prepare('SELECT id FROM clubs WHERE slug = ?');

db.transaction(() => {
    for (const name of rawClubs) {
        if (name.trim() === 'team') continue;

        const slug = slugify(name);
        insertStmt.run(name, slug, `NNY ${name} resmi öğrenci kulübü sayfasıdır. Kulübümüz okulun en aktif topluluklarından biridir.`);

        const club = getClubId.get(slug);
        if (club) {
            // Add a dummy announcement if none exists (just strictly adding one)
            // Check existing announcements count to avoid dupes on re-seed?
            // For simplicity just insert one.
            announceStmt.run('Hoş Geldiniz', 'Yeni dönem kayıtlarımız başlamıştır, standımıza bekleriz!', club.id);
        }
    }
})();

console.log('Database seeded successfully!');
