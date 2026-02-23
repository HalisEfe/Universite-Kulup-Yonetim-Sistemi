import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Removed Outfit font references
import Link from "next/link";
import "./globals.css";
import { yoneticiMi } from "@/lib/kimlik";
import { cikisYap } from "@/app/kimlik-islemleri";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NNY Öğrenci Kulüpleri",
  description: "Nuh Naci Yazgan Üniversitesi Öğrenci Kulüpleri Yönetim Sistemi",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const yonetici = await yoneticiMi();

  return (
    <html lang="tr">
      <body className={inter.className}>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <header style={{
            background: '#003B79',
            color: 'white',
            padding: '1rem 0',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ background: 'white', color: '#003B79', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '1.2rem' }}>NNY</span>
                Öğrenci Kulüpleri
              </Link>

              <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <Link href="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Ana Sayfa</Link>
                <Link href="/kulupler" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Kulüpler</Link>
                <Link href="/etkinlikler" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Etkinlikler</Link>
                <Link href="/belgeler" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Belgeler</Link>

                {yonetici && (
                  <>
                    <Link href="/yonetim" style={{ color: '#D40026', textDecoration: 'none' }}>PANEL</Link>
                    <form action={cikisYap}>
                      <button style={{
                        background: '#f3f4f6',
                        border: '1px solid #d1d5db',
                        padding: '0.4rem 1rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        color: '#374151'
                      }}>
                        Çıkış Yap
                      </button>
                    </form>
                  </>
                )}
              </nav>
            </div>
          </header>

          {/* Main Content */}
          <main style={{ flex: 1, background: '#f9fafb', padding: '2rem 0' }}>
            {children}
          </main>

          {/* Footer */}
          <footer style={{ background: '#1f2937', color: '#9ca3af', padding: '3rem 0', marginTop: 'auto' }}>
            <div className="container">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                <div>
                  <h3 style={{ color: 'white', marginBottom: '1rem' }}>NNY Öğrenci Kulüpleri</h3>
                  <p style={{ fontSize: '0.9rem' }}>
                    Nuh Naci Yazgan Üniversitesi Sağlık, Kültür ve Spor Daire Başkanlığı bünyesindeki öğrenci kulüpleri yönetim sistemi.
                  </p>
                </div>
                <div>
                  <h3 style={{ color: 'white', marginBottom: '1rem' }}>Hızlı Bağlantılar</h3>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    <li style={{ marginBottom: '0.5rem' }}><Link href="/hakkimizda" style={{ color: '#9ca3af', textDecoration: 'none' }}>Hakkımızda</Link></li>
                    <li style={{ marginBottom: '0.5rem' }}><Link href="/yonerge" style={{ color: '#9ca3af', textDecoration: 'none' }}>Yönerge</Link></li>
                    <li style={{ marginBottom: '0.5rem' }}><Link href="/iletisim" style={{ color: '#9ca3af', textDecoration: 'none' }}>İletişim</Link></li>
                  </ul>
                </div>
                <div>
                  <h3 style={{ color: 'white', marginBottom: '1rem' }}>SKS Daire Başkanlığı</h3>
                  <p style={{ fontSize: '0.9rem' }}>
                    Kuzey Çevreyolu, Erkilet Dere Mah.<br />
                    Kocasinan / KAYSERİ
                  </p>
                </div>
              </div>
              <div style={{ borderTop: '1px solid #374151', marginTop: '2rem', paddingTop: '1rem', textAlign: 'center', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <div>&copy; {new Date().getFullYear()} Nuh Naci Yazgan Üniversitesi. Tüm hakları saklıdır.</div>
                <Link href="/giris" style={{ color: '#4b5563', textDecoration: 'none', fontSize: '0.75rem', opacity: 0.6, transition: 'opacity 0.2s' }}>
                  Personel Girişi
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
