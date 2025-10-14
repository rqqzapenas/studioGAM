"use client";
import Image from "next/image";
import { Button } from "../ui/button";
import { Gift } from "lucide-react";
import Link from "next/link";
import React from "react";


const images = [
    { id: "pack-1", src: "https://i.postimg.cc/3NNbLjWw/topicofig01.webp", alt: "Figurinhas para vídeos de grau", hint: "stickers for videos" },
    { id: "pack-2", src: "https://i.postimg.cc/kGGhjNDn/topicofig02.webp", alt: "Figurinhas de moto para vídeos", hint: "motorcycle stickers" },
    { id: "pack-3", src: "https://i.postimg.cc/L550ykhX/topicofig03.webp", alt: "Templates de edição de vídeo", hint: "video templates" },
    { id: "pack-4", src: "https://i.postimg.cc/gjjBMyrj/topicofig04.webp", alt: "Efeitos de vídeo", hint: "video effects" },
    { id: "pack-5", src: "https://i.postimg.cc/8cYXxFrk/topicofig05.webp", alt: "Mais templates de edição", hint: "editing templates" },
    { id: "pack-6", src: "https://i.postimg.cc/J0FYSyBz/topicofig06.webp", alt: "Outra visualização de templates", hint: "templates preview" }
];
const duplicatedImages = [...images, ...images];


export default function InsidePack() {
    return (
        <section className="py-16 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline">
                    <span className="text-purple-400">VEJA O PACK</span> <span className="text-gray-100">POR DENTRO</span>
                </h2>

                <div className="scroll-loop-horizontal">
                    <div className="scroll-content-horizontal-fast">
                        {duplicatedImages.map((image, index) => (
                            <div key={`${image.id}-${index}`} className="mx-4 flex-shrink-0">
                                <div className="p-1 h-full flex items-center justify-center">
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        width={200}
                                        height={192}
                                        className="h-48 w-auto object-contain bg-transparent"
                                        data-ai-hint={image.hint}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="text-center mt-12">
                    <Button size="lg" asChild className="w-full md:w-auto bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-xl hover:scale-105 transform transition h-auto py-4 px-10 font-headline animated-glow">
                        <Link href="#final-offer">
                            QUERO MEU PACK + ENTRAR NO SORTEIO
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
