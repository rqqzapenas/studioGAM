'use client';
import Image from "next/image";
import { Star, Trophy } from "lucide-react";
import React from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const winners = [
  {
    id: "winner-1",
    name: "Lucas M. - São Paulo/SP",
    avatarId: "winner-1-avatar",
    testimonial: "Caraca, nem acreditei quando vi! Ganhei mesmo o capacete Norisk, brabo demais! Valeu, Pack Viral, o material já é top e ainda vem com esses prêmios. Tmj!",
    imageHint: "profile portrait"
  },
  {
    id: "winner-2",
    name: "Jéssica S. - Rio de Janeiro/RJ",
    avatarId: "winner-2-avatar",
    testimonial: "Gente, surreal! Além de destravar minhas edições, fui sorteada e ganhei o capacete. Qualidade absurda. Obrigada pela oportunidade, super recomendo!",
    imageHint: "profile portrait"
  },
  {
    id: "winner-3",
    name: "Lucas Almeida - Belo Horizonte/MG",
    avatarId: "testimonial-5",
    testimonial: "Show! Chegou o capacete do sorteio. Valeu demais, rapaziada do Pack Viral! Confiança total.",
    imageHint: "profile portrait",
    helmetImage: "https://i.postimg.cc/fbbpZtPC/image.png"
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
  const avatarImage = PlaceHolderImages.find(img => img.id === winner.avatarId);

  return (
    <div className="bg-gradient-to-br from-purple-900/40 to-black/60 rounded-xl p-6 shadow-lg border-2 border-purple-700/80 flex flex-col h-full w-[350px] flex-shrink-0 mx-4 transition-all hover:shadow-purple-500/40 hover:scale-[1.02] hover:border-purple-600">
      {winner.helmetImage && (
         <div className="relative w-full aspect-video mb-4 rounded-md overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.5)] border-2 border-purple-700">
            <Image
                src={winner.helmetImage}
                alt="Capacete ganho no sorteio"
                fill
                className="object-cover"
                data-ai-hint="helmet motorcycle"
            />
        </div>
      )}
      <div className="flex items-center gap-4 mb-4">
        {avatarImage && (
          <Image
            src={avatarImage.imageUrl}
            alt={winner.name}
            width={60}
            height={60}
            className="w-14 h-14 rounded-full object-cover border-2 border-yellow-400"
            data-ai-hint={winner.imageHint}
          />
        )}
        <div>
          <div className="font-bold text-white text-base md:text-lg">{winner.name}</div>
          <Rating />
        </div>
      </div>
      <p className="text-purple-200 flex-grow italic text-sm md:text-base">"{winner.testimonial}"</p>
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
