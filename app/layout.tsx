import type { Metadata } from 'next';
import { Fraunces, Newsreader, JetBrains_Mono, Caveat } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  axes: ['opsz', 'SOFT'],
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
});

const jbm = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jbm',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gajahmada — Mie Ayam Pangsit Sejak 1987',
  description:
    'Warung keluarga. Mie ayam pangsit, dimasak pelan, sejak 1987. Jakarta · Bandung · Yogyakarta.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${newsreader.variable} ${jbm.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
