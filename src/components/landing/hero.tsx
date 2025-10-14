import { Button } from "../ui/button";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative px-4 py-24 md:py-32 text-center overflow-hidden h-[80vh] md:h-screen flex flex-col justify-center items-center">
      <Image
        src="https://i.postimg.cc/qMwPtkgG/e467e6bc3fca7d5ef4bc0d1630c24c10.jpg"
        alt="Background de um motociclista fazendo manobra"
        fill
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        style={{ transform: 'scale(1.1)' }}
        priority
        data-ai-hint="motorcycle wheelie city"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-purple-900/60 z-0"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight font-headline uppercase text-gray-100" style={{ textShadow: '0 2px 20px rgba(0, 0, 0, 0.8)' }}>
          <span className="text-purple-400">Viralize</span> seu vídeo em menos de <span className="text-purple-400">24 Horas</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed"  style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.7)' }}>
          O método <strong className="font-bold text-purple-400">"copia e cola"</strong> para bater <strong className="font-bold text-purple-400">+24K de views</strong> com templates e áudios que já fizeram outros perfis de grau <strong className="font-bold text-purple-400">explodirem</strong>.
        </p>
        <Button size="lg" asChild className="bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-lg md:text-xl hover:scale-105 transform transition h-auto py-4 px-10 font-headline animated-glow">
          <Link href="#final-offer">QUERO LIBERAR MEU PACK AGORA</Link>
        </Button>
      </div>
    </section>
  );
}
