import db from '@/lib/veritabani';
import YoneticiPaneli from '@/components/YoneticiPaneli';
import { kimlikKontrol } from '@/lib/kimlik';

export const dynamic = 'force-dynamic';

export default async function YonetimSayfasi() {
    await kimlikKontrol();

    const clubs = db.prepare('SELECT * FROM clubs ORDER BY name ASC').all();
    const members = db.prepare('SELECT * FROM members ORDER BY joined_at DESC').all();
    const events = db.prepare('SELECT * FROM events ORDER BY event_date ASC').all();
    const documents = db.prepare('SELECT * FROM documents').all();

    return <YoneticiPaneli clubs={clubs} members={members} events={events} documents={documents} />;
}
