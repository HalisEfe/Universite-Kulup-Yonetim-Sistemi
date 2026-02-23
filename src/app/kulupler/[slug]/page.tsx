import db from '@/lib/veritabani';
import KatilimFormu from '@/components/KatilimFormu';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function KulupSayfasi({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const kulup = db.prepare('SELECT * FROM clubs WHERE slug = ?').get(slug) as any;

    if (!kulup) {
        notFound();
    }

    const duyurular = db.prepare('SELECT * FROM announcements WHERE club_id = ? ORDER BY created_at DESC').all(kulup.id) as any[];

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>

            {/* Breadcrumb - Resmi Stil */}
            <div style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: '#666', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>
                <Link href="/" style={{ textDecoration: 'none', color: '#666' }}>Ana Sayfa</Link>
                <span style={{ margin: '0 0.5rem' }}>/</span>
                <span style={{ color: '#003B79', fontWeight: '600' }}>{kulup.name}</span>
            </div>

            {/* Hero Başlık - Kurumsal Stil */}
            <div style={{
                background: '#003B79',
                borderRadius: '4px',
                padding: '3rem 2rem',
                color: 'white',
                marginBottom: '2rem',
                borderLeft: '6px solid #D40026'
            }}>
                <div style={{ maxWidth: '900px' }}>
                    <span style={{
                        background: 'rgba(255, 255, 255, 0.15)',
                        color: 'white',
                        padding: '0.2rem 0.8rem',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        fontWeight: '500',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        marginBottom: '1rem',
                        display: 'inline-block',
                        border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                        {kulup.category || 'Genel'}
                    </span>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '700', lineHeight: '1.2', marginBottom: '0.5rem', color: 'white' }}>
                        {kulup.name}
                    </h1>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>

                {/* Ana İçerik Sütunu */}
                <div style={{ flex: 2 }}>

                    {/* Bilgi Kartları Satırı - Temiz & Resmi */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ padding: '1.2rem', background: 'white', border: '1px solid #e5e7eb', borderTop: '3px solid #003B79', borderRadius: '4px' }}>
                            <div style={{ fontSize: '0.8rem', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Akademik Danışman</div>
                            <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#111827', marginTop: '0.3rem' }}>{kulup.advisor}</div>
                        </div>
                        <div style={{ padding: '1.2rem', background: 'white', border: '1px solid #e5e7eb', borderTop: '3px solid #003B79', borderRadius: '4px' }}>
                            <div style={{ fontSize: '0.8rem', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Kayıtlı Üye</div>
                            <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#111827', marginTop: '0.3rem' }}>{kulup.member_count} Öğrenci</div>
                        </div>
                    </div>

                    {/* Duyurular Bölümü - Resmi Liste */}
                    <div style={{ marginBottom: '2rem', background: 'white', border: '1px solid #e5e7eb', borderRadius: '4px' }}>
                        <h2 style={{ fontSize: '1.3rem', padding: '1.5rem', borderBottom: '1px solid #e5e7eb', margin: 0, color: '#003B79', fontWeight: '700' }}>
                            Duyurular
                        </h2>

                        {duyurular.length > 0 ? (
                            <div style={{ padding: '1.5rem' }}>
                                {duyurular.map((duyuru) => (
                                    <div key={duyuru.id} style={{
                                        display: 'flex',
                                        marginBottom: '1.5rem',
                                        paddingBottom: '1.5rem',
                                        borderBottom: duyuru !== duyurular[duyurular.length - 1] ? '1px solid #f3f4f6' : 'none'
                                    }}>
                                        {/* Tarih Bloğu */}
                                        <div style={{
                                            background: '#f8f9fa',
                                            padding: '0.8rem',
                                            border: '1px solid #e5e7eb',
                                            borderRadius: '4px',
                                            textAlign: 'center',
                                            minWidth: '85px',
                                            height: 'fit-content',
                                            marginRight: '1.5rem'
                                        }}>
                                            <div style={{ fontSize: '1.6rem', fontWeight: '700', color: '#333', lineHeight: '1' }}>
                                                {new Date(duyuru.created_at).getDate()}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: '#666', textTransform: 'uppercase', marginTop: '2px' }}>
                                                {new Date(duyuru.created_at).toLocaleString('tr-TR', { month: 'long' })}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: '#999' }}>
                                                {new Date(duyuru.created_at).getFullYear()}
                                            </div>
                                        </div>

                                        {/* İçerik */}
                                        <div>
                                            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#111827', fontWeight: '600' }}>{duyuru.title}</h3>
                                            <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>{duyuru.content}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ padding: '2rem', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                                Aktif duyuru bulunmamaktadır.
                            </div>
                        )}
                    </div>

                    {/* Hakkında Bölümü - Akademik Stil */}
                    <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '4px', padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.3rem', borderBottom: '2px solid #D40026', display: 'inline-block', paddingBottom: '0.5rem', color: '#003B79', marginBottom: '1.5rem', fontWeight: '700' }}>
                            Kulüp Hakkında
                        </h2>
                        <div style={{ lineHeight: '1.8', color: '#333', fontSize: '1rem', textAlign: 'justify' }}>
                            {kulup.description.split('\n').map((paragraf: string, i: number) => (
                                <p key={i} style={{ marginBottom: '1rem' }}>{paragraf}</p>
                            ))}
                        </div>
                    </div>


                    {/* Etkinlikler Bölümü - Akademik Takvim Stili */}
                    <div style={{ marginBottom: '2rem', background: 'white', border: '1px solid #e5e7eb', borderRadius: '4px' }}>
                        <h2 style={{ fontSize: '1.3rem', padding: '1.5rem', borderBottom: '1px solid #e5e7eb', margin: 0, color: '#003B79', fontWeight: '700' }}>
                            Yaklaşan Etkinlikler
                        </h2>

                        {(() => {
                            const etkinlikler = db.prepare('SELECT * FROM events WHERE club_id = ? ORDER BY event_date ASC').all(kulup.id) as any[];

                            if (etkinlikler.length > 0) {
                                return (
                                    <div style={{ padding: '1.5rem', display: 'grid', gap: '1rem' }}>
                                        {etkinlikler.map((etkinlik) => {
                                            const tarih = new Date(etkinlik.event_date);
                                            return (
                                                <div key={etkinlik.id} style={{ display: 'flex', border: '1px solid #eee', borderRadius: '4px', overflow: 'hidden' }}>
                                                    <div style={{ background: '#003B79', color: 'white', padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: '80px' }}>
                                                        <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{tarih.getDate()}</div>
                                                        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase' }}>{tarih.toLocaleString('tr-TR', { month: 'short' })}</div>
                                                    </div>
                                                    <div style={{ padding: '1rem', flex: 1 }}>
                                                        <h4 style={{ margin: '0 0 0.2rem 0', color: '#111827' }}>
                                                            {etkinlik.title}
                                                        </h4>
                                                        <div style={{ fontSize: '0.9rem', color: '#666' }}>
                                                            <span>📍 {etkinlik.location || 'Kampüs'}</span>
                                                            <span style={{ margin: '0 0.5rem' }}>•</span>
                                                            <span>⏰ {etkinlik.time || '12:00'}</span>
                                                        </div>
                                                        <Link href={`/etkinlikler/${etkinlik.id}`} style={{ display: 'inline-block', marginTop: '0.5rem', fontSize: '0.85rem', color: '#003B79', fontWeight: '600', textDecoration: 'none' }}>
                                                            Detaylar →
                                                        </Link>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                );
                            } else {
                                return (
                                    <div style={{ padding: '2rem', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                                        Bu kulüp için planlanmış etkinlik bulunmuyor.
                                    </div>
                                );
                            }
                        })()}
                    </div>

                </div>

                {/* Yan Sütun: Katılım Formu */}
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <div style={{ position: 'sticky', top: '2rem' }}>
                        <KatilimFormu clubId={kulup.id} />

                        {/* Bilgi Kutusu - Kurumsal */}
                        <div style={{ marginTop: '1.5rem', padding: '1.5rem', background: '#f8f9fa', border: '1px solid #e5e7eb', borderRadius: '4px' }}>
                            <h4 style={{ color: '#003B79', marginBottom: '0.8rem', fontSize: '1rem', fontWeight: '600' }}>Üyelik Bilgilendirmesi</h4>
                            <p style={{ fontSize: '0.9rem', color: '#555', lineHeight: '1.5', margin: 0 }}>
                                Kulübe üye olarak etkinliklerden haberdar olabilir, üniversite onaylı sertifika programlarına katılmaya hak kazanabilirsiniz.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
