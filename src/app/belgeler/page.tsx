import db from '@/lib/veritabani';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Belgeler | NNY Öğrenci Kulüpleri"
};

export const dynamic = 'force-dynamic';

export default function BelgelerSayfasi() {
    // Veritabanından belgeleri çek
    const belgeler = db.prepare('SELECT * FROM documents').all() as any[];

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <div style={{ paddingBottom: '2rem', borderBottom: '1px solid #e5e7eb', marginBottom: '2rem', paddingTop: '2rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontFamily: '"Times New Roman", Times, serif', color: '#003B79', marginBottom: '0.5rem' }}>
                    Dokümanlar ve Formlar
                </h1>
                <p style={{ fontSize: '1.2rem', color: '#666' }}>
                    Kulüp işlemleri için gerekli resmi formları buradan indirebilirsiniz.
                </p>
            </div>

            <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '4px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#f8f9fa', color: '#333', textAlign: 'left', borderBottom: '2px solid #e5e7eb' }}>
                            <th style={{ padding: '1rem' }}>Belge Adı</th>
                            <th style={{ padding: '1rem', width: '100px' }}>Tür</th>
                            <th style={{ padding: '1rem', width: '120px' }}>Boyut</th>
                            <th style={{ padding: '1rem', width: '120px' }}>İşlem</th>
                        </tr>
                    </thead>
                    <tbody>
                        {belgeler.length > 0 ? belgeler.map((belge, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                <td style={{ padding: '1rem', fontWeight: '500', color: '#333' }}>
                                    <span style={{ marginRight: '0.5rem' }}>📄</span>
                                    {belge.title}
                                    {belge.description && (
                                        <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.2rem', fontWeight: 'normal' }}>
                                            {belge.description}
                                        </div>
                                    )}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{ fontSize: '0.75rem', background: '#e5e7eb', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', color: '#555' }}>
                                        {belge.type}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', color: '#666', fontSize: '0.9rem' }}>{belge.size}</td>
                                <td style={{ padding: '1rem' }}>
                                    <a href={belge.url} style={{ color: '#003B79', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600' }}>
                                        İndir
                                    </a>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>Henüz yüklü belge bulunmuyor.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '4px', color: '#c2410c', fontSize: '0.9rem', display: 'flex', gap: '0.5rem' }}>
                <span>ℹ️</span>
                <span>İndirdiğiniz formları bilgisayar ortamında doldurup ıslak imzalı olarak SKS Daire Başkanlığına teslim ediniz.</span>
            </div>
        </div>
    );
}
