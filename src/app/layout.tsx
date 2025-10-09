import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import FluidBackground from '@/components/landing/fluid-background';

export const metadata: Metadata = {
  title: 'CapCut Grau Pack: Viral Video Editing',
  description: 'Viraliza seus vídeos de grau em minutos com o pack de edição mais brabo do CapCut.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Poppins:wght@700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-black text-white antialiased overflow-x-hidden">
        <FluidBackground />
        <div className="relative z-10">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
