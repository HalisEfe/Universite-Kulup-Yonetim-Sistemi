'use client';

import { duyuruOlustur, uyeSil, danismanGuncelle, kulupOlustur, kulupSil, uyeOnayla, uyeReddet, etkinlikOlustur, etkinlikSil, belgeYukle, belgeSil } from '@/app/yonetim-islemleri';
import { cikisYap } from '@/app/kimlik-islemleri';
import { useState } from 'react';

export default function YoneticiPaneli({ clubs, members, events, documents }: { clubs: any[], members: any[], events: any[], documents: any[] }) {
    const [aktifSekme, setAktifSekme] = useState('kulupler');
    const [secilenKulupId, setSecilenKulupId] = useState<number | null>(null);
    const [modalAcik, setModalAcik] = useState(false);

    // Seçilen kulübün verileri
    const secilenKulup = clubs.find(c => c.id === secilenKulupId);
    const secilenKulupUyeleri = members.filter(m => m.club_id === secilenKulupId);
    const bekleyenler = secilenKulupUyeleri.filter(m => m.status === 'pending');
    const onaylilar = secilenKulupUyeleri.filter(m => m.status === 'approved' || !m.status);

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1rem', fontFamily: 'sans-serif' }}>

            {/* Üst Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
                <h1 style={{ fontSize: '1.5rem', color: '#333', margin: 0 }}>Yönetim Paneli</h1>
                <form action={cikisYap}>
                    <button style={{ color: '#d32f2f', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', textDecoration: 'underline' }}>Çıkış Yap</button>
                </form>
            </div>

            {/* Sekmeler */}
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
                <TabButton label="Kulüpler" active={aktifSekme === 'kulupler'} onClick={() => setAktifSekme('kulupler')} />
                <TabButton label="Etkinlikler" active={aktifSekme === 'etkinlikler'} onClick={() => setAktifSekme('etkinlikler')} />
                <TabButton label="Belgeler" active={aktifSekme === 'belgeler'} onClick={() => setAktifSekme('belgeler')} />
            </div>

            {/* === KULÜPLER === */}
            {aktifSekme === 'kulupler' && (
                <div>
                    {!secilenKulup ? (
                        <>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <button onClick={() => setModalAcik(true)} style={primaryBtnStyle}>+ Yeni Kulüp Ekle</button>
                            </div>

                            {/* Kulüp Listesi */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                                {clubs.map(kulup => {
                                    const bekleyenSayisi = members.filter(m => m.club_id === kulup.id && m.status === 'pending').length;
                                    return (
                                        <div key={kulup.id} onClick={() => setSecilenKulupId(kulup.id)} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '6px', cursor: 'pointer', background: 'white', transition: 'box-shadow 0.2s' }}>
                                            <div style={{ fontWeight: 'bold', color: '#003B79' }}>{kulup.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>{kulup.member_count} Üye</div>
                                            {bekleyenSayisi > 0 && (
                                                <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#e65100', fontWeight: 'bold' }}>
                                                    {bekleyenSayisi} yeni başvuru
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Yeni Kulüp Modal */}
                            {modalAcik && (
                                <div style={modalOverlayStyle}>
                                    <div style={modalContentStyle}>
                                        <h3>Yeni Kulüp</h3>
                                        <form action={async (fd) => { await kulupOlustur(fd); setModalAcik(false); }}>
                                            <input name="name" placeholder="Adı" required style={inputStyle} />
                                            <select name="category" style={inputStyle}>
                                                <option>Kategori Seçiniz</option>
                                                <option>Bilim</option><option>Spor</option><option>Kültür</option><option>Mesleki</option><option>Sosyal Sorumluluk</option>
                                            </select>
                                            <textarea name="description" placeholder="Açıklama" style={inputStyle}></textarea>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button type="button" onClick={() => setModalAcik(false)} style={secondaryBtnStyle}>İptal</button>
                                                <button style={primaryBtnStyle}>Kaydet</button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        // Kulüp Detay Alanı
                        <div>
                            <button onClick={() => setSecilenKulupId(null)} style={{ marginBottom: '1rem', background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}>← Listeye Dön</button>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', background: '#fafafa', padding: '1rem', borderRadius: '4px' }}>
                                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{secilenKulup.name}</h2>
                                <form action={async (fd) => { if (confirm('Silinecek?')) { await kulupSil(fd); setSecilenKulupId(null); } }}>
                                    <input type="hidden" name="clubId" value={secilenKulup.id} />
                                    <button style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem' }}>Sil</button>
                                </form>
                            </div>

                            {/* Bekleyenler */}
                            {bekleyenler.length > 0 && (
                                <div style={{ marginBottom: '2rem', padding: '1rem', background: '#fff3e0', border: '1px solid #ffe0b2', borderRadius: '4px' }}>
                                    <h4 style={{ margin: '0 0 1rem 0', color: '#e65100' }}>Onay Bekleyenler ({bekleyenler.length})</h4>
                                    <ul style={{ listStyle: 'none', padding: 0 }}>
                                        {bekleyenler.map(m => (
                                            <li key={m.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', paddingBottom: '0.5rem', borderBottom: '1px solid #ffcc80' }}>
                                                <span>{m.full_name} ({m.student_id})</span>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <form action={uyeOnayla}><input type="hidden" name="memberId" value={m.id} /><input type="hidden" name="clubId" value={secilenKulup.id} /><button style={{ cursor: 'pointer', color: 'green', border: 'none', background: 'none' }}>Onayla</button></form>
                                                    <form action={uyeReddet}><input type="hidden" name="memberId" value={m.id} /><button style={{ cursor: 'pointer', color: 'red', border: 'none', background: 'none' }}>Reddet</button></form>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Hızlı İşlemler */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                                <div style={{ padding: '1rem', border: '1px solid #eee', borderRadius: '4px' }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#333' }}>Danışman</h4>
                                    <form action={danismanGuncelle} style={{ display: 'flex', gap: '0.5rem' }}>
                                        <input type="hidden" name="clubId" value={secilenKulup.id} />
                                        <input name="advisor" defaultValue={secilenKulup.advisor} placeholder="Ad Soyad" style={{ ...inputStyle, marginBottom: 0 }} />
                                        <button style={primaryBtnStyle}>Güncelle</button>
                                    </form>
                                </div>
                                <div style={{ padding: '1rem', border: '1px solid #eee', borderRadius: '4px' }}>
                                    <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#333' }}>Duyuru Yap</h4>
                                    <form action={async (fd) => { await duyuruOlustur(fd); alert('Yayınlandı'); }}>
                                        <input type="hidden" name="clubId" value={secilenKulup.id} />
                                        <input name="title" placeholder="Başlık" required style={{ ...inputStyle, marginBottom: '0.5rem' }} />
                                        <input name="content" placeholder="İçerik" required style={{ ...inputStyle, marginBottom: '0.5rem' }} />
                                        <button style={primaryBtnStyle}>Yayınla</button>
                                    </form>
                                </div>
                            </div>

                            {/* Üye Listesi */}
                            <h4 style={{ fontSize: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Üyeler</h4>
                            {onaylilar.length > 0 ? (
                                <table style={{ width: '100%', fontSize: '0.9rem' }}>
                                    <tbody>
                                        {onaylilar.map(u => (
                                            <tr key={u.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                                <td style={{ padding: '0.5rem' }}>{u.student_id}</td>
                                                <td style={{ padding: '0.5rem' }}>{u.full_name}</td>
                                                <td style={{ padding: '0.5rem', textAlign: 'right' }}>
                                                    <form action={uyeSil}><input type="hidden" name="memberId" value={u.id} /><input type="hidden" name="clubId" value={secilenKulup.id} /><button style={{ color: '#aaa', border: 'none', background: 'none', cursor: 'pointer' }}>Sil</button></form>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : <p style={{ color: '#999' }}>Üye yok.</p>}
                        </div>
                    )}
                </div>
            )}

            {/* === ETKİNLİKLER === */}
            {aktifSekme === 'etkinlikler' && (
                <div>
                    <div style={{ marginBottom: '2rem', padding: '1rem', background: '#f9f9f9', borderRadius: '4px' }}>
                        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1rem' }}>Yeni Etkinlik</h3>
                        <form action={async (fd) => { await etkinlikOlustur(fd); alert('Eklendi'); }} style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: 'minmax(200px, 1fr) minmax(200px, 1fr) 100px' }}>
                            <input name="title" placeholder="Etkinlik Adı" required style={inputStyle} />
                            <select name="clubId" required style={inputStyle}>
                                <option value="">Kulüp Seç</option>
                                {clubs.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                            <input type="date" name="event_date" required style={inputStyle} />
                            <input type="time" name="time" required style={inputStyle} />
                            <input name="location" placeholder="Yer" style={inputStyle} />
                            <button style={{ ...primaryBtnStyle, gridColumn: 'span 3' }}>Kaydet</button>
                        </form>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#eee', textAlign: 'left', fontSize: '0.9rem' }}>
                                <th style={{ padding: '0.5rem' }}>Tarih</th>
                                <th style={{ padding: '0.5rem' }}>Etkinlik</th>
                                <th style={{ padding: '0.5rem' }}>Kulüp</th>
                                <th style={{ padding: '0.5rem' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map(e => (
                                <tr key={e.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '0.5rem' }}>{e.event_date}</td>
                                    <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>{e.title}</td>
                                    <td style={{ padding: '0.5rem' }}>{e.club_name}</td>
                                    <td style={{ padding: '0.5rem', textAlign: 'right' }}>
                                        <form action={etkinlikSil}><input type="hidden" name="id" value={e.id} /><button style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Sil</button></form>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* === BELGELER === */}
            {aktifSekme === 'belgeler' && (
                <div>
                    <div style={{ marginBottom: '2rem', padding: '1rem', background: '#f9f9f9', borderRadius: '4px' }}>
                        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1rem' }}>Belge Yükle</h3>
                        <form action={async (fd) => { await belgeYukle(fd); alert('Yüklendi'); }} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <input name="title" placeholder="Belge Adı" required style={inputStyle} />
                            <input type="file" name="file" required style={inputStyle} />
                            <button style={primaryBtnStyle}>Yükle</button>
                        </form>
                    </div>

                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {documents.map(d => (
                            <li key={d.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem', borderBottom: '1px solid #eee' }}>
                                <span>📄 {d.title} <span style={{ color: '#999', fontSize: '0.8rem' }}>({d.size})</span></span>
                                <form action={belgeSil}><input type="hidden" name="id" value={d.id} /><button style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Sil</button></form>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

// Minimal Stiller
const inputStyle = { padding: '0.5rem', border: '1px solid #ccc', borderRadius: '3px', width: '100%', boxSizing: 'border-box' as const };
const primaryBtnStyle = { background: '#003B79', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '3px', cursor: 'pointer' };
const secondaryBtnStyle = { background: '#eee', color: '#333', border: 'none', padding: '0.5rem 1rem', borderRadius: '3px', cursor: 'pointer' };
const modalOverlayStyle = { position: 'fixed' as const, top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 99 };
const modalContentStyle = { background: 'white', padding: '2rem', borderRadius: '4px', width: '300px' };

function TabButton({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            style={{
                background: 'none',
                border: 'none',
                borderBottom: active ? '3px solid #003B79' : '3px solid transparent',
                paddingBottom: '5px',
                cursor: 'pointer',
                fontWeight: active ? 'bold' : 'normal',
                color: active ? '#003B79' : '#666',
                fontSize: '1rem'
            }}
        >
            {label}
        </button>
    );
}
