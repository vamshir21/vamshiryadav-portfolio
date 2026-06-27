import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vamshi R Yadav | AI/ML Engineer",
  description:
    "Portfolio of Vamshi R Yadav, an AI/ML engineer specializing in NLP, transformers, and production-ready ML applications.",
  metadataBase: new URL("https://vamshiryadav-portfolio.vercel.app"),
};

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Education", href: "/#education" },
  { name: "Resume", href: "/resume" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/#contact" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bebas.variable}`}>
        <div className="gotham-rain"></div>
        {/* ================= HEADER ================= */}
        <header className="nav-header">
          <div className="container nav-container" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            {/* Left */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/" className="batman-font" style={{ fontSize: '1.5rem', color: 'var(--lego-yellow)' }}>
                Vamshi R Yadav
              </Link>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=vamshiryadav@gmail.com&su=Bat-Signal%20Received%20—%20Portfolio%20Inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="lego-button"
                style={{ fontSize: '1rem', padding: '0.4rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <img src="/classic_logo.jpg" alt="Bat Signal" style={{ height: '20px', width: 'auto', borderRadius: '50%' }} />
                Send Bat-Signal
              </a>
            </div>

            {/* Right */}
            <nav className="nav-links" style={{ flexWrap: 'wrap' }}>
              {navigation.map((item) => (
                <Link key={item.name} href={item.href} className="nav-link">
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        {/* ================= MAIN ================= */}
        <main className="container" style={{ padding: '3rem 1.5rem' }}>
          {children}
        </main>

        {/* ================= FOOTER ================= */}
        <footer className="footer" style={{ borderTop: '4px solid var(--lego-yellow)', backgroundColor: '#000', padding: '4rem 0' }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
            <img src="/classic_logo.jpg" alt="Footer Batman Logo" style={{ 
              width: '150px',
              borderRadius: '50%',
              marginBottom: '1.5rem',
              filter: 'drop-shadow(0px 0px 10px rgba(255, 215, 0, 0.5))' 
            }} />
            <div className="batman-quote" style={{ fontSize: '1.5rem', textAlign: 'center', maxWidth: '600px', lineHeight: '1.4' }}>
              "I only work in black. And sometimes very, very dark grey. <br/>
              <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Also, I have a 9-pack. I'm shredded.</span>"
            </div>
            <div>
              <span style={{ fontWeight: 'bold', letterSpacing: '0.1em' }}>© 2025 VAMSHI R YADAV. ALL RIGHTS RESERVED (AND BY RIGHTS, I MEAN BAT-RIGHTS).</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
