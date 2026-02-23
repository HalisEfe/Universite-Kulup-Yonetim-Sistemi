import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Yönerge | NNY Öğrenci Kulüpleri"
};

export default function RegulationsPage() {
    return (
        <div className="container" style={{ maxWidth: '900px', paddingTop: '2rem', paddingBottom: '4rem' }}>

            <div style={{ paddingBottom: '2rem', borderBottom: '1px solid #e5e7eb', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontFamily: '"Times New Roman", Times, serif', color: '#003B79', marginBottom: '0.5rem' }}>
                    Öğrenci Kulüpleri Yönergesi
                </h1>
                <p style={{ fontSize: '1.2rem', color: '#D40026', fontWeight: 600 }}>
                    Resmi Gazete Tarihi: 01.09.2024
                </p>
            </div>

            <div style={{ background: 'white', padding: '3rem', border: '1px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                <h4 style={{ textAlign: 'center', marginBottom: '2rem', fontWeight: 'bold' }}>NUH NACİ YAZGAN ÜNİVERSİTESİ<br />ÖĞRENCİ KULÜPLERİ KURULUŞ VE İŞLEYİŞ YÖNERGESİ</h4>

                <div style={{ lineHeight: '1.8', textAlign: 'justify' }}>
                    <p><strong>BİRİNCİ BÖLÜM - Amaç ve Kapsam</strong></p>
                    <p>
                        <strong>Madde 1:</strong> Bu yönergenin amacı, Nuh Naci Yazgan Üniversitesi öğrencilerinin ders dışı "Bilim, Kültür, Sanat ve Spor" etkinliklerini düzenlemek amacıyla kuracakları kulüplerin kuruluş ve işleyiş esaslarını düzenlemektir.
                    </p>
                    <br />

                    <p><strong>İKİNCİ BÖLÜM - Kuruluş Esasları</strong></p>
                    <p>
                        <strong>Madde 5:</strong> Bir öğrenci kulübünün kurulabilmesi için en az 7 kurucu üye öğrenci ve 1 akademik danışman gereklidir. Başvurular her akademik yılın başında SKS Daire Başkanlığına yapılır.
                    </p>
                    <p>
                        <strong>Madde 6:</strong> Aynı amaçla faaliyet gösteren ikinci bir kulüp kurulamaz.
                    </p>
                    <br />

                    <p><strong>ÜÇÜNCÜ BÖLÜM - Üyelik</strong></p>
                    <p>
                        <strong>Madde 9:</strong> Üniversitenin tüm kayıtlı öğrencileri kulüplere üye olabilir. Üyelik başvurusu kulüp yönetiminin onayı ile kesinleşir. Disiplin cezası alan öğrencilerin kulüp yöneticisi olmaları mümkün değildir.
                    </p>
                    <br />

                    <div style={{ textAlign: 'center', marginTop: '2rem', padding: '1rem', background: '#f8f9fa', fontSize: '0.9rem', color: '#666' }}>
                        * Bu metin özet niteliğindedir. Tam metin için Öğrenci İşleri veya SKS Daire Başkanlığına başvurunuz.
                    </div>
                </div>
            </div>

        </div>
    );
}
