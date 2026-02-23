import db from '@/lib/veritabani';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: "Etkinlik Takvimi | NNY Öğrenci Kulüpleri"
};

export const dynamic = 'force-dynamic';

export default function EtkinliklerSayfasi() {
    // Veritabanından etkinlikleri çek
    const etkinlikler = db.prepare('SELECT * FROM events ORDER BY event_date ASC').all() as any[];

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <div style={{ background: '#003B79', color: 'white', padding: '3rem', borderRadius: '4px', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: 0, fontFamily: '"Times New Roman", Times, serif' }}>
                    Akademik Etkinlik Takvimi
                </h1>
                <p style={{ marginTop: '0.5rem', opacity: 0.8 }}>
                    Üniversitemiz kulüplerinin düzenlediği tüm etkinlikleri buradan takip edebilirsiniz.
                </p>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {etkinlikler.length > 0 ? etkinlikler.map(etkinlik => {
                    const tarih = new Date(etkinlik.event_date);
                    const gun = tarih.getDate();
                    const ay = tarih.toLocaleString('tr-TR', { month: 'long' }).toUpperCase();
                    const yil = tarih.getFullYear();

                    return (
                        <div key={etkinlik.id} style={{ display: 'flex', background: 'white', border: '1px solid #e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>

                            {/* Tarih Bloğu */}
                            <div style={{
                                background: '#f8f9fa',
                                padding: '1.5rem',
                                minWidth: '120px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRight: '1px solid #e5e7eb'
                            }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 'bold', lineHeight: 1, color: '#333' }}>{gun}</span>
                                <span style={{ fontSize: '1rem', fontWeight: '600', color: '#D40026' }}>{ay}</span>
                                <span style={{ fontSize: '0.9rem', color: '#666' }}>{yil}</span>
                            </div>

                            {/* Bilgi Bloğu */}
                            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div style={{ fontSize: '0.85rem', color: '#666', textTransform: 'uppercase', marginBottom: '0.25rem', letterSpacing: '0.5px' }}>
                                    {etkinlik.club_name || 'NNY Genel'}
                                </div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#003B79', margin: '0 0 0.5rem 0' }}>
                                    {etkinlik.title}
                                </h3>
                                <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.95rem', color: '#4b5563' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                        📍 {etkinlik.location || 'Kampüs'}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                        ⏰ {etkinlik.time || '12:00'}
                                    </span>
                                </div>
                            </div>

                            {/* Aksiyon Bloğu */}
                            <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', borderLeft: '1px solid #e5e7eb', background: '#fcfcfc' }}>
                                <Link href={`/etkinlikler/${etkinlik.id}`} style={{
                                    textDecoration: 'none',
                                    padding: '0.5rem 1.5rem',
                                    border: '1px solid #003B79',
                                    background: 'transparent',
                                    color: '#003B79',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    whiteSpace: 'nowrap'
                                }}>
                                    Detaylar
                                </Link>
                            </div>
                        </div>
                    )
                }) : (
                    <p style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>Henüz planlanmış bir etkinlik bulunmuyor.</p>
                )}
            </div>
        </div>
    );
}
