import db from '@/lib/veritabani';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function EtkinlikDetaySayfasi({ params }: { params: Promise<{ id: string }> }) {
    // Next.js yeni versiyonlarda params promise oluyor, bu yüzden await ediyoruz.
    const { id } = await params;

    const etkinlik = db.prepare('SELECT * FROM events WHERE id = ?').get(id) as any;

    if (!etkinlik) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <h1>Etkinlik Bulunamadı</h1>
                <Link href="/etkinlikler" style={{ color: '#003B79', textDecoration: 'underline' }}>Takvime Dön</Link>
            </div>
        );
    }

    const tarih = new Date(etkinlik.event_date);
    const gun = tarih.getDate();
    const ay = tarih.toLocaleString('tr-TR', { month: 'long' });
    const yil = tarih.getFullYear();

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem', maxWidth: '800px' }}>
            {/* Breadcrumb */}
            <div style={{ marginBottom: '2rem', fontSize: '0.9rem', color: '#666' }}>
                <Link href="/etkinlikler" style={{ textDecoration: 'none', color: '#003B79' }}>Etkinlik Takvimi</Link>
                <span style={{ margin: '0 0.5rem' }}>/</span>
                <span>Detaylar</span>
            </div>

            {/* Etkinlik Başlık Kartı */}
            <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                <div style={{ background: '#003B79', color: 'white', padding: '2rem' }}>
                    <div style={{ textTransform: 'uppercase', fontSize: '0.85rem', opacity: 0.8, letterSpacing: '1px', marginBottom: '0.5rem' }}>
                        {etkinlik.club_name || 'Üniversite Geneli'}
                    </div>
                    <h1 style={{ margin: 0, fontSize: '2rem', fontFamily: '"Times New Roman", Times, serif' }}>
                        {etkinlik.title}
                    </h1>
                </div>

                <div style={{ padding: '2rem' }}>
                    {/* Meta Veriler */}
                    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid #f3f4f6' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.5rem', borderRadius: '50%' }}>📅</span>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: '#666' }}>Tarih</div>
                                <div style={{ fontWeight: 600, color: '#333' }}>{gun} {ay} {yil}</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ background: '#fce7f3', color: '#be185d', padding: '0.5rem', borderRadius: '50%' }}>⏰</span>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: '#666' }}>Saat</div>
                                <div style={{ fontWeight: 600, color: '#333' }}>{etkinlik.time || 'Belirtilmedi'}</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ background: '#dcfce7', color: '#15803d', padding: '0.5rem', borderRadius: '50%' }}>📍</span>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: '#666' }}>Konum</div>
                                <div style={{ fontWeight: 600, color: '#333' }}>{etkinlik.location || 'Kampüs'}</div>
                            </div>
                        </div>
                    </div>

                    {/* Açıklama */}
                    <div style={{ lineHeight: '1.8', color: '#374151', fontSize: '1.1rem', whiteSpace: 'pre-wrap' }}>
                        {etkinlik.description || 'Bu etkinlik için detaylı açıklama girilmemiş.'}
                    </div>

                </div>
            </div>
        </div>
    );
}
