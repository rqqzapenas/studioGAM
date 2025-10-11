'use client';
import Image from "next/image";
import { Star, Trophy } from "lucide-react";
import React from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const winners = [
  {
    id: "winner-1",
    name: "LK do Grau - SP",
    testimonial: "Chegou memo, família, sem caô! Achei que era só papo, mas o capacete tá na mão. O pack já tinha dado a letra nos meus vídeos, agora com o Norisk novo, a gente decola. Esquece!",
    helmetImage: "https://i.postimg.cc/021KBFTt/image.png",
  },
  {
    id: "winner-2",
    name: "Jessica244 - RJ",
    testimonial: "Meninas, se liga! Ganhei! Tô no grau, viralizando com o pack e agora com um capacete que é puro luxo. Não é só pra menino não, a gente domina também! Podem confiar.",
    helmetImage: "https://i.postimg.cc/QMKjvvQb/image.png",
  },
  {
    id: "winner-3",
    name: "Lucas Almeida - BH",
    testimonial: "Tá aqui a prova, pra quem duvidou. Chegou certinho em casa. O pack já é outro nível, mas ganhar um capacete desses no sorteio... aí os caras se superaram. Respeito máximo!",
    helmetImage: "https://i.postimg.cc/3NpbqGxS/image.png"
  },
  {
    id: "winner-4",
    name: "DN_do_Corte - BA",
    testimonial: "Bagulho chegou aqui na Bahia! Pense numa felicidade. Já tava fazendo uns vídeos chave com as dicas do pack, agora vou mandar o grau trajado. Valeu demais, Pack Viral!",
    helmetImage: "https://i.postimg.cc/DZfBS3xx/image.png",
  },
    {
    id: "winner-5",
    name: "Rafaela_XT - MG",
    testimonial: "Gente, tô em choque! O capacete é mais lindo pessoalmente. Já tô me sentindo a própria rainha do grau. O investimento no pack foi nada perto do que eu tô aprendendo e agora esse presentão!",
    helmetImage: "https://i.postimg.cc/wTMZWLc4/image.png",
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
  const avatarImage = winner.helmetImage ? PlaceHolderImages.find(img => img.id === winner.id) : null;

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
