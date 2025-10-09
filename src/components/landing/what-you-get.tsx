"use client";

import Script from "next/script";

export default function WhatYouGet() {
  return (
    <section className="py-20 px-4 bg-black/30 section-transition-bottom">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-6 font-headline uppercase tracking-widest">
            <span className="text-white">O que você leva</span> <span className="text-purple-400">(Na prática)</span>
        </h2>
        <p className="text-lg text-purple-300 mb-8 max-w-2xl mx-auto">
          Assista ao vídeo abaixo para ver um resumo de tudo que você vai dominar com o pack.
        </p>

        <div className="w-full max-w-[800px] mx-auto my-10 shadow-[0_0_30px_rgba(168,85,247,0.5)] rounded-lg overflow-hidden border-2 border-purple-700">
          <Script src="https://fast.wistia.com/player.js" strategy="beforeInteractive"></Script>
          <Script src="https://fast.wistia.com/embed/vrtqhfkqb1.js" strategy="beforeInteractive"></Script>
          <style>{`
            wistia-player[media-id='vrtqhfkqb1']:not(:defined) { 
              background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/vrtqhfkqb1/swatch'); 
              display: block; 
              filter: blur(5px); 
              padding-top:56.25%; 
            }
          `}</style> 
          {/* @ts-ignore */}
          <wistia-player media-id="vrtqhfkqb1" aspect="1.7777777777777777"></wistia-player>
        </div>

      </div>
    </section>
  );
}
