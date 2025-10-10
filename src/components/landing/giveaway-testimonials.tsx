'use client';
import Image from "next/image";
import { Star, Trophy } from "lucide-react";
import React from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { PlaceHolderImages } from "@/lib/placeholder-images";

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
    <div className="bg-gradient-to-br from-purple-900/40 to-black/60 rounded-xl p-6 shadow-lg border-2 border-purple-700/80 flex flex-col h-full transition-all hover:shadow-purple-500/40 hover:scale-[1.02] hover:border-purple-600">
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
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-12 font-headline text-white uppercase tracking-wider">
          Quem já <span className="text-yellow-400">ganhou o capacete</span>
        </h2>
         <Carousel 
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[plugin.current]}
            className="w-full"
          >
          <CarouselContent className="-ml-4">
              {winners.map((winner, index) => (
                <CarouselItem key={winner.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <WinnerCard winner={winner} />
                  </div>
                </CarouselItem>
              ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
