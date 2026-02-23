'use client'

import { useActionState } from 'react';
import { kulubeKatil } from '@/app/islemler';

const baslangicDurumu = {
    success: false,
    message: '',
}

export default function KatilimFormu({ clubId }: { clubId: number }) {
    const [durum, formIslemi] = useActionState(kulubeKatil, baslangicDurumu);

    return (
        <div className="card" style={{ borderTop: '4px solid #003B79' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: '#111827' }}>Kulübe Katıl</h3>

            {durum.message && (
                <div style={{
                    padding: '1rem',
                    borderRadius: '4px',
                    marginBottom: '1rem',
                    background: durum.success ? '#dcfce7' : '#fee2e2',
                    border: `1px solid ${durum.success ? '#bbf7d0' : '#fecaca'}`,
                    color: durum.success ? '#166534' : '#991b1b',
                    fontSize: '0.9rem'
                }}>
                    {durum.message}
                </div>
            )}

            {(!durum.success) && (
                <form action={formIslemi}>
                    <input type="hidden" name="clubId" value={clubId} />

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#4b5563', fontWeight: '500' }}>Ad Soyad</label>
                        <input name="fullName" type="text" placeholder="Adınız Soyadınız" required style={{ border: '1px solid #d1d5db', background: 'white', color: '#1f2937' }} />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#4b5563', fontWeight: '500' }}>Öğrenci Numarası</label>
                        <input name="studentId" type="text" placeholder="Örn: 2023123456" required style={{ border: '1px solid #d1d5db', background: 'white', color: '#1f2937' }} />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#4b5563', fontWeight: '500' }}>Telefon (İsteğe bağlı)</label>
                        <input name="phone" type="tel" placeholder="0555..." style={{ border: '1px solid #d1d5db', background: 'white', color: '#1f2937' }} />
                    </div>

                    <button type="submit" className="btn" style={{ width: '100%', marginTop: '0.5rem' }}>
                        Üye Ol
                    </button>
                </form>
            )}
        </div>
    );
}
