import db from '@/lib/veritabani';
import KulupListesi from '@/components/KulupListesi';

// Add dynamic config to ensure new data (like migration changes) is picked up
export const dynamic = 'force-dynamic';

export default function Home() {
  const clubs = db.prepare('SELECT * FROM clubs ORDER BY name ASC').all();

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '3rem', paddingTop: '1rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '700', color: '#003B79' }}>
          Öğrenci Kulüpleri
        </h1>
        <div style={{ width: '60px', height: '4px', background: '#D40026', margin: '0 auto 1.5rem' }}></div>
        <p style={{ fontSize: '1.1rem', color: '#666', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
          Üniversitemizdeki sosyal, kültürel ve bilimsel faaliyetlerin merkezi olan öğrenci kulüplerimizle
          akademi dışındaki hayatınızı zenginleştirin.
        </p>
      </div>

      <KulupListesi clubs={clubs} />
    </div>
  );
}
