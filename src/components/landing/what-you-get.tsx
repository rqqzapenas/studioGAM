"use client";

import { PlayCircle, X } from "lucide-react";
import { useState } from "react";

export default function WhatYouGet() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section className="py-20 px-4 bg-black/30 section-transition-bottom">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-6 font-headline uppercase tracking-widest">
            <span className="text-white">O que você leva</span> <span className="text-purple-600">(Na prática)</span>
        </h2>
        <p className="text-lg text-purple-300 mb-8 max-w-2xl mx-auto">
          Assista ao vídeo abaixo para ver um resumo de tudo que você vai dominar com o pack.
        </p>

        <div className="relative group w-full max-w-3xl mx-auto aspect-video rounded-xl overflow-hidden cursor-pointer border-2 border-purple-600 shadow-[0_0_30px_rgba(168,85,247,0.5)]" onClick={() => setLightboxOpen(true)}>
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all z-10"></div>
          <img src="https://i.imgur.com/kH8pCah.jpg" alt="Video thumbnail" className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <PlayCircle className="w-24 h-24 text-white/80 group-hover:text-white group-hover:scale-110 transition-transform drop-shadow-2xl" />
          </div>
        </div>
      </div>
      
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setLightboxOpen(false)}>
            <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => setLightboxOpen(false)} className="absolute -top-10 right-0 text-white hover:text-purple-400 transition-colors z-10">
                    <X size={32} />
                </button>
                <div className="aspect-video bg-black rounded-lg shadow-[0_0_30px_rgba(168,85,247,0.7)] border border-purple-700">
                    <iframe 
                        width="100%" 
                        height="100%" 
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                        className="rounded-lg">
                    </iframe>
                </div>
            </div>
        </div>
      )}
    </section>
  );
}
