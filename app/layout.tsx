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
        {/* ================= HEADER ================= */}
        <header className="nav-header">
          <div className="container nav-container" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            {/* Left */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/" className="batman-font" style={{ fontSize: '1.5rem', color: 'var(--lego-yellow)' }}>
                Vamshi R Yadav
              </Link>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=vamshiryadav@gmail.com&su=Let’s%20Talk%20—%20Portfolio%20Inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="lego-button"
                style={{ fontSize: '1rem', padding: '0.4rem 1rem' }}
              >
                Let&apos;s talk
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
        <footer className="footer">
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <span>© 2025 Vamshi R Yadav. All rights reserved.</span>
            </div>
            <div>
              <span>Built with Next.js and Vanilla CSS (Lego Batman Style).</span>
            </div>
            <div className="batman-quote">
              "I only work in black. And sometimes very, very dark grey."
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
