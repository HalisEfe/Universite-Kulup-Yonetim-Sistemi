import Database from 'better-sqlite3';
import path from 'path';

// Veritabanı dosyasının yolu
const dbYolu = path.join(process.cwd(), 'clubs.db');

let db: any;

try {
    db = new Database(dbYolu, { fileMustExist: false });
    // Performans için WAL modunu aç
    db.pragma('journal_mode = WAL');
} catch (hata) {
    console.error('Veritabanı bağlantı hatası:', hata);
    throw hata;
}

export default db;
