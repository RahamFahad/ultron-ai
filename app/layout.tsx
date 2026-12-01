import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ULTRON AI Assistant',
  description: 'Personal Voice AI Assistant',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-red-500">{children}</body>
    </html>
  );
}
