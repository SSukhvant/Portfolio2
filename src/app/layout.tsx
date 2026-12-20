import type { Metadata } from 'next';
import '../index.css';
export const metadata: Metadata = { metadataBase: new URL('https://sukhvant.vercel.app'), title: 'Sukhvant Singh — Full Stack Developer', description: 'Building web applications, AI agents and AI-powered products.', alternates: { canonical: '/' }, openGraph: { type: 'website', title: 'Sukhvant Singh — Full Stack Developer', url: '/' } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
return <html lang="en" className="dark scroll-smooth"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600;700&family=Newsreader:ital,wght@0,400;0,500;1,400&display=swap" /></head><body className="antialiased min-h-screen">{children}</body></html>;
}
