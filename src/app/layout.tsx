import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GanitSutra — CBSE Maths Notes, PYQs & Model Papers (Class 6–12)',
  description:
    'Free, open-access CBSE Class 6–12 Mathematics chapter notes, practice exercises, 10 years of Previous Year Papers (PYQs), and Model Test Papers by Shivam Barik (Sadiq Nagar, New Delhi).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Recursive:wght@400;500;600;700&family=Chivo+Mono:wght@500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased">
        {children}
      </body>
    </html>
  );
}
