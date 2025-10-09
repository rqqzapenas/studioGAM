"use client";
import Image from "next/image";
import { Button } from "../ui/button";
import { Gift, PlayCircle, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const images = [
    { id: "pack-1", src: "https://i.imgur.com/v82b8aC.jpg", hint: "templates capcut" },
    { id: "pack-2", src: "https://i.imgur.com/kH8pCah.jpg", hint: "video editing" },
    { id: "pack-3", src: "https://i.imgur.com/W2d2SgT.jpg", hint: "pdf guide" },
    { id: "pack-4", src: "https://i.imgur.com/E13rYgL.jpg", hint: "organized folders" }
];

const texts = [
    "Prints dos templates dentro do CapCut",
    "Vídeo “antes e depois” mostrando o efeito",
    "Preview do PDF “Guia de Viralização”",
    "Pastas organizadas por tipo: áudio, template, efeito, sticker"
]

export default function InsidePack() {
    const [lightboxOpen, setLightboxOpen] = useState(false);

    return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline">
            <span className="text-purple-400">VEJA O PACK</span> <span className="text-gray-100">POR DENTRO</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {images.map((image, index) => (
                <div key={image.id} className="group text-center">
                    <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden border-2 border-purple-700 transform group-hover:scale-105 transition-transform group-hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                        <Image src={image.src} alt={texts[index]} width={300} height={300} className="w-full h-full object-cover" data-ai-hint={image.hint} />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-gray-300">{texts[index]}</p>
                </div>
            ))}
        </div>
        <div className="text-center">
            <Button size="lg" asChild className="bg-transparent border-2 border-purple-500 text-purple-400 font-black text-xl hover:scale-105 hover:bg-purple-500 hover:text-black transform transition h-auto py-4 px-10 font-headline">
              <Link href="#giveaway">
                <Gift className="mr-3" />
                VER PRÊMIO DO SORTEIO
              </Link>
            </Button>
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
