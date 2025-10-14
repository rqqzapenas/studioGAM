import { Button } from "../ui/button";
import { Gift, Flame } from "lucide-react";
import Link from "next/link";

export default function Giveaway() {
  return (
    <section id="giveaway" className="py-20 px-4 scroll-mt-20">
      <div className="max-w-4xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-purple-900 via-purple-800 to-black border-2 border-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.6)]">
        <div className="flex justify-center items-center gap-2 mb-4">
          <Gift className="w-8 h-8 text-yellow-300" />
          <p className="text-xl font-bold text-yellow-300 uppercase tracking-widest">Sorteio Exclusivo</p>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 font-headline uppercase" style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.3)' }}>
          Ganhe um Capacete Norisk Zerado
        </h2>
        <p className="text-lg text-purple-200 mb-6 max-w-2xl mx-auto">
          Ao adquirir o Pack Viral PRO, você automaticamente entra no sorteio de um capacete original Norisk.
        </p>
        <div className="relative w-full max-w-md mx-auto mb-6 rounded-lg overflow-hidden bg-black flex justify-center items-center aspect-video shadow-[0_0_30px_rgba(168,85,247,0.5)] border-2 border-purple-700">
            <video
              src="/video_03.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
            />
        </div>
        <div className="inline-block bg-black/50 text-yellow-300 px-4 py-2 rounded-full font-semibold mb-8 border border-yellow-400/50">
            <Flame className="w-5 h-5 inline-block mr-2 animate-pulse" />
            <span>Restam apenas 47 vagas para participar</span>
        </div>
        <Button size="lg" asChild className="w-full md:w-auto bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-lg hover:scale-105 transform transition h-auto py-4 px-8 animated-glow whitespace-normal">
          <Link href="#final-offer">
            Quero participar do sorteio + liberar meu pack
          </Link>
        </Button>
      </div>
    </section>
  );
}
