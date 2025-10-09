import Image from "next/image";
import { Button } from "../ui/button";
import { Gift } from "lucide-react";

export default function Giveaway() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-purple-900/80 to-black">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 font-headline uppercase tracking-widest" style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.3)' }}>
          Sorteio Exclusivo
        </h2>
        <p className="text-2xl text-purple-300 font-bold mb-8">
          Ganhe um Capacete Norisk Zero Bala!
        </p>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-square max-w-sm mx-auto w-full">
            <Image 
              src="https://i.imgur.com/gK2sYyB.png" 
              alt="Capacete Norisk para sorteio" 
              layout="fill" 
              objectFit="contain" 
              data-ai-hint="motorcycle helmet"
              className="drop-shadow-[0_10px_25px_rgba(168,85,247,0.4)]"
            />
          </div>
          <div className="text-left md:text-left">
            <p className="text-lg text-gray-200 mb-6 leading-relaxed">
              Todos que adquirirem o Pack PRO até o final desta oferta estarão automaticamente participando do sorteio de um capacete Norisk novinho.
            </p>
            <p className="text-gray-400 text-sm mb-8">
              O sorteio será realizado ao vivo em nosso Instagram assim que as vagas se esgotarem. Não perca essa chance dupla!
            </p>
            <Button size="lg" className="w-full md:w-auto bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-lg hover:scale-105 transform transition h-auto py-4 px-8 animated-glow">
              <Gift className="mr-3" />
              Garantir acesso + Sorteio
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
