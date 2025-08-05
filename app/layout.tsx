import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Internship Test',
  description: 'Next.js + Tailwind Project',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
