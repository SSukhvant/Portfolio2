import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Newsreader } from 'next/font/google';
import '../index.css';
const inter = Inter({ subsets: ['latin'], variable: '--portfolio-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--portfolio-mono', display: 'swap' });
const serif = Newsreader({ subsets: ['latin'], variable: '--portfolio-serif', display: 'swap', style: ['normal', 'italic'] });
export const metadata: Metadata = { metadataBase: new URL('https://sukhvant.vercel.app'), title: 'Sukhvant Singh — Full Stack Developer', description: 'Building web applications, AI agents and AI-powered products.', alternates: { canonical: '/' }, openGraph: { type: 'website', title: 'Sukhvant Singh — Full Stack Developer', url: '/' } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
return <html lang="en" className={`dark scroll-smooth ${inter.variable} ${mono.variable} ${serif.variable}`}><body className="antialiased min-h-screen">{children}</body></html>;
}
