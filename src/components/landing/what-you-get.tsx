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

        <div className="w-full max-w-3xl mx-auto aspect-video rounded-xl overflow-hidden border-2 border-purple-600 shadow-[0_0_30px_rgba(168,85,247,0.5)]">
            <Script src="https://fast.wistia.com/player.js" async></Script>
            <Script src="https://fast.wistia.com/embed/dqvfw7vhjc.js" async type="module"></Script>
            <style jsx global>{`
              wistia-player[media-id='dqvfw7vhjc']:not(:defined) {
                background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/dqvfw7vhjc/swatch');
                display: block;
                filter: blur(5px);
                padding-top: 56.25%;
              }
            `}</style>
            <div
                className="wistia_embed wistia_async_dqvfw7vhjc"
                style={{ height: '100%', position: 'relative', width: '100%' }}
            >&nbsp;</div>
        </div>
      </div>
    </section>
  );
}
