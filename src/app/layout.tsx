import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import FluidBackground from '@/components/landing/fluid-background';
import { Inter, Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-poppins',
});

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
      <body className={cn(
        "font-body bg-black text-white antialiased overflow-x-hidden",
        inter.variable,
        poppins.variable
      )}>
        <div className="relative overflow-x-hidden">
          <FluidBackground />
          <div className="relative z-10">
            {children}
          </div>
          <Toaster />
        </div>
      </body>
    </html>
  );
}
