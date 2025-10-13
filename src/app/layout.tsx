import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import FluidBackground from '@/components/landing/fluid-background';
import { Inter, Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';
import Script from 'next/script';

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
      <head>
        <Script id="utmify-pixel" strategy="beforeInteractive">
          {`
            window.pixelId = "68ed06d0088ce033bc312b53";
            (function(){
              var a = document.createElement("script");
              a.async = true;
              a.defer = true;
              a.src = "https://cdn.utmify.com.br/scripts/pixel/pixel.js";
              if (document.head) {
                document.head.appendChild(a);
              }
            })();

            (function(){
              function getParam(name) {
                name = name.replace(/[\\[\\]]/g, "\\\\$&");
                var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)");
                var results = regex.exec(window.location.href);
                if (!results || !results[2]) return null;
                return decodeURIComponent(results[2].replace(/\\+/g, " "));
              }

              var utmParams = {};
              ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(p){
                var v = getParam(p);
                if (v) utmParams[p] = v;
              });
              
              var creative = getParam("creative_id") || getParam("ad_id") || getParam("creative");
              if (creative) utmParams.creative = creative;

              if (Object.keys(utmParams).length > 0) {
                localStorage.setItem("utmify_params", JSON.stringify(utmParams));
              }
              
              window.utmify_params = JSON.parse(localStorage.getItem("utmify_params") || "{}");
            })();
          `}
        </Script>
      </head>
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
