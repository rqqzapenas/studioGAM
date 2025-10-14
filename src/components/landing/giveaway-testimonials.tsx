'use client';
import Image from "next/image";
import { Star, Trophy } from "lucide-react";
import React from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const winners = [
  {
    id: "winner-1",
    name: "Ganhador Sorteio #1",
    testimonial: "Depoimento do ganhador sobre o prêmio e o pack.",
    helmetImage: "https://i.postimg.cc/VvvH79vK/depsorteio01.webp",
  },
  {
    id: "winner-2",
    name: "Ganhadora Sorteio #2",
    testimonial: "Depoimento da ganhadora sobre o prêmio e o pack.",
    helmetImage: "https://i.postimg.cc/kGGhjNGY/depsorteio02.webp",
  },
  {
    id: "winner-3",
    name: "Ganhador Sorteio #3",
    testimonial: "Depoimento do ganhador sobre o prêmio e o pack.",
    helmetImage: "https://i.postimg.cc/VvvH79vH/depsorteio03.webp"
  },
  {
    id: "winner-4",
    name: "Ganhadora Sorteio #4",
    testimonial: "Depoimento da ganhadora sobre o prêmio e o pack.",
    helmetImage: "https://i.postimg.cc/ZnnDfPn2/depsorteio04.webp",
  }
];
const duplicatedWinners = [...winners, ...winners];


const Rating = () => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
    ))}
  </div>
);

const WinnerCard = ({ winner }: { winner: (typeof winners)[0] }) => {
  return (
    <div className="bg-gradient-to-br from-purple-900/40 to-black/60 rounded-xl p-6 shadow-lg border-2 border-purple-700/80 flex flex-col h-full w-[350px] flex-shrink-0 mx-4 transition-all hover:shadow-purple-500/40 hover:scale-[1.02] hover:border-purple-600">
      {winner.helmetImage && (
         <div className="relative w-full aspect-[9/16] mb-4 rounded-md overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.5)] border-2 border-purple-700">
            <Image
                src={winner.helmetImage}
                alt="Depoimento de ganhador do sorteio"
                fill
                className="object-contain"
                data-ai-hint="testimonial screenshot"
            />
        </div>
      )}
      <div className="flex items-center gap-4 mb-4">
        <div>
          <div className="font-bold text-white text-base md:text-lg">{winner.name}</div>
          <Rating />
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-purple-800 flex items-center gap-2 text-sm text-yellow-400/90 font-semibold">
        <Trophy className="w-5 h-5" />
        <span>Ganhador(a) do Sorteio</span>
      </div>
    </div>
  );
}

export default function GiveawayTestimonials() {
  return (
    <section className="py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-12 font-headline text-white uppercase tracking-wider">
          Quem já <span className="text-yellow-400">ganhou o capacete</span>
        </h2>
        <div
          className="scroll-loop-horizontal"
        >
          <div className="scroll-content-horizontal">
            {duplicatedWinners.map((winner, index) => (
               <WinnerCard key={`${winner.id}-${index}`} winner={winner} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
