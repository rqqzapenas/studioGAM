"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

export default function WhatYouGet() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // We delay mounting the player slightly to ensure the page is interactive first.
    const timer = setTimeout(() => {
        setIsMounted(true);
    }, 1000); // Increased delay to ensure main thread is free
    return () => clearTimeout(timer);
  }, []);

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
          <Script src="https://fast.wistia.com/player.js" strategy="afterInteractive" />
          
          {isMounted ? (
            <div
              className="wistia_responsive_padding"
              style={{ padding: "56.25% 0 0 0", position: "relative" }}
            >
              <div
                className="wistia_responsive_wrapper"
                style={{
                  height: "100%",
                  left: 0,
                  position: "absolute",
                  top: 0,
                  width: "100%",
                }}
              >
                <div
                  className="wistia_embed wistia_async_vrtqhfkqb1 videoFoam=true"
                  style={{ height: "100%", position: "relative", width: "100%" }}
                >
                  &nbsp;
                </div>
              </div>
            </div>
          ) : (
            <div 
              style={{ 
                padding: "56.25% 0 0 0", 
                position: "relative", 
                background: "url(https://i.postimg.cc/44zvYhJD/imgi-24-c79ef4fa-b6e6-4ebb-bdb0-c9eb06423691.png) no-repeat center center",
                backgroundSize: 'cover',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}
            >
                <p className="text-purple-300">Carregando vídeo...</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
