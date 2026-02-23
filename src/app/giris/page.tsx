'use client'

import { useActionState } from 'react';
import { girisYap } from '../kimlik-islemleri';

const baslangicDurumu = {
    success: false,
    message: '',
}

export default function GirisSayfasi() {
    const [durum, formIslemi] = useActionState(girisYap, baslangicDurumu);

    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
                <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#003B79', fontSize: '1.8rem' }}>Yönetici Girişi</h1>

                {durum.message && (
                    <div style={{
                        padding: '1rem',
                        background: '#fee2e2',
                        color: '#991b1b',
                        borderRadius: '4px',
                        marginBottom: '1rem',
                        fontSize: '0.9rem',
                        textAlign: 'center'
                    }}>
                        {durum.message}
                    </div>
                )}

                <form action={formIslemi}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4b5563' }}>Kullanıcı Adı</label>
                        <input name="username" type="text" required style={{ width: '100%', padding: '0.8rem', border: '1px solid #d1d5db', borderRadius: '4px' }} />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4b5563' }}>Şifre</label>
                        <input name="password" type="password" required style={{ width: '100%', padding: '0.8rem', border: '1px solid #d1d5db', borderRadius: '4px' }} />
                    </div>

                    <button className="btn" style={{ width: '100%', padding: '0.8rem' }}>Giriş Yap</button>

                    <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                        <p style={{ fontSize: '0.8rem', color: '#888' }}>
                            (Demo: admin / 1234)
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}
