'use client'

import { useState } from 'react';
import Link from 'next/link';

export default function KulupListesi({ clubs }: { clubs: any[] }) {
    const [aramaMetni, setAramaMetni] = useState('');
    const [kategori, setKategori] = useState('Tümü');

    const kategoriler = ['Tümü', 'Bilim', 'Spor', 'Kültür', 'Mesleki', 'Sosyal Sorumluluk', 'Genel'];

    const filtrelenmisKulupler = clubs.filter(kulup => {
        const aramaEslesti = kulup.name.toLowerCase().includes(aramaMetni.toLowerCase());
        const kategoriEslesti = kategori === 'Tümü' || kulup.category === kategori;
        return aramaEslesti && kategoriEslesti;
    });

    return (
        <div>
            {/* Arama ve Filtreler */}
            <div className="card" style={{ marginBottom: '2rem', background: '#f8f9fa' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'center' }}>

                    <input
                        type="text"
                        placeholder="Kulüp adı ara..."
                        value={aramaMetni}
                        onChange={(e) => setAramaMetni(e.target.value)}
                        style={{ maxWidth: '300px', marginBottom: 0 }}
                    />

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {kategoriler.map(kat => (
                            <button
                                key={kat}
                                onClick={() => setKategori(kat)}
                                style={{
                                    padding: '0.6rem 1rem',
                                    borderRadius: '4px',
                                    border: `1px solid ${kategori === kat ? '#003B79' : '#e5e7eb'}`,
                                    background: kategori === kat ? '#003B79' : 'white',
                                    color: kategori === kat ? 'white' : '#4b5563',
                                    cursor: 'pointer',
                                    fontWeight: '500',
                                    fontSize: '0.9rem'
                                }}
                            >
                                {kat}
                            </button>
                        ))}
                    </div>

                </div>
            </div>

            {/* Sonuçlar */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '2rem',
                paddingBottom: '4rem'
            }}>
                {filtrelenmisKulupler.map((kulup) => (
                    <Link href={`/kulupler/${kulup.slug}`} key={kulup.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', borderTop: '4px solid #003B79' }}>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#D40026', fontWeight: 'bold' }}>{kulup.category}</span>
                            </div>
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.8rem', color: '#1f2937' }}>{kulup.name}</h2>
                            <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6' }}>
                                {kulup.description ? kulup.description.substring(0, 100) + '...' : 'Kulüp açıklaması bulunmuyor.'}
                            </p>
                        </div>
                        <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #f3f4f6', display: 'flex', justifyContent: 'flex-end' }}>
                            <span style={{
                                color: '#D40026',
                                fontWeight: '600',
                                fontSize: '0.85rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px'
                            }}>
                                İncele &rsaquo;
                            </span>
                        </div>
                    </Link>
                ))}
                {filtrelenmisKulupler.length === 0 && (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#6b7280', padding: '2rem' }}>
                        Aradığınız kriterlere uygun kulüp bulunamadı.
                    </div>
                )}
            </div>
        </div>
    );
}
