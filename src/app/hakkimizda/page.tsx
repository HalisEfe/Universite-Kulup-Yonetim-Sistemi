import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Hakkımızda | NNY Öğrenci Kulüpleri"
};

export default function AboutPage() {
    return (
        <div className="container" style={{ maxWidth: '900px', paddingTop: '2rem', paddingBottom: '4rem' }}>

            {/* Header */}
            <div style={{ paddingBottom: '2rem', borderBottom: '1px solid #e5e7eb', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontFamily: '"Times New Roman", Times, serif', color: '#003B79', marginBottom: '0.5rem' }}>
                    SKS ve Öğrenci Kulüpleri
                </h1>
                <p style={{ fontSize: '1.2rem', color: '#666', lineHeight: '1.6' }}>
                    Nuh Naci Yazgan Üniversitesi Sağlık, Kültür ve Spor Daire Başkanlığı
                </p>
            </div>

            {/* Content Section */}
            <div style={{ lineHeight: '1.8', color: '#333', fontSize: '1.1rem', textAlign: 'justify' }}>
                <p style={{ marginBottom: '1.5rem' }}>
                    Üniversitemiz Sağlık, Kültür ve Spor Daire Başkanlığı (SKS), öğrencilerimizin ders dışı zamanlarını en verimli şekilde değerlendirmelerini sağlamak amacıyla faaliyet göstermektedir. Bu kapsamda kurulan öğrenci toplulukları, sosyal, kültürel, sanatsal ve sportif alanlarda etkinlikler düzenleyerek kampüs yaşamını canlandırmaktadır.
                </p>
                <p style={{ marginBottom: '1.5rem' }}>
                    Öğrenci kulüplerimiz, liderlik becerilerini geliştirmek, takım çalışmasını deneyimlemek ve topluma faydalı projeler üretmek isteyen tüm öğrencilerimize kapılarını açmaktadır.
                </p>

                <h3 style={{ fontSize: '1.5rem', color: '#D40026', marginTop: '3rem', marginBottom: '1rem', borderLeft: '4px solid #003B79', paddingLeft: '1rem' }}>
                    Vizyonumuz
                </h3>
                <p style={{ marginBottom: '1.5rem' }}>
                    Öğrencilerimizin akademik başarılarının yanı sıra sosyal zeka ve kültürel birikim açısından da donanımlı bireyler olarak mezun olmalarını sağlamak.
                </p>

                <h3 style={{ fontSize: '1.5rem', color: '#D40026', marginTop: '2rem', marginBottom: '1rem', borderLeft: '4px solid #003B79', paddingLeft: '1rem' }}>
                    İletişim
                </h3>
                <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '4px', border: '1px solid #e5e7eb' }}>
                    <strong>Adres:</strong> Kuzey Yerleşkesi, İdari Bina Kat: 1 <br />
                    <strong>E-Posta:</strong> sks@nny.edu.tr <br />
                    <strong>Telefon:</strong> 444 0 NNY (Dahili: 1234)
                </div>
            </div>

        </div>
    );
}
