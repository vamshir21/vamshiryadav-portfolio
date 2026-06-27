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
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM17.47 14.16C16.89 15.65 15.77 16.5 14.39 16.5C13.25 16.5 12.35 15.95 12 15C11.65 15.95 10.75 16.5 9.61 16.5C8.23 16.5 7.11 15.65 6.53 14.16C6.11 13.06 6.06 11.53 6.94 10.4C7.71 9.42 8.7 9 9.8 9C10.66 9 11.4 9.4 12 10.05C12.6 9.4 13.34 9 14.2 9C15.3 9 16.29 9.42 17.06 10.4C17.94 11.53 17.89 13.06 17.47 14.16Z" fill="black"/>
                  <path d="M12 11.5L10.5 8.5L9.5 9L11 12H13L14.5 9L13.5 8.5L12 11.5Z" fill="black"/>
                </svg>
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
