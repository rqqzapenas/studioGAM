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
      </div>
    </section>
  );
}
