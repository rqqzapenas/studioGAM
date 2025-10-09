import { Flame, Zap } from "lucide-react";
import CountdownTimer from "./countdown-timer";

export default function Hero() {
  return (
    <section className="relative px-4 py-12 bg-gradient-to-b from-black via-red-950 to-black">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block bg-red-600 text-white px-6 py-2 rounded-full font-bold mb-4 animate-bounce">
          <Zap className="inline w-5 h-5 mr-2" />
          LANÇAMENTO EXCLUSIVO
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight font-headline">
          <span className="text-red-500">PACK DE EDIÇÃO</span>
          <br />
          <span className="text-yellow-400">GRAU</span>
          <br />
          <span className="text-white">CAPCUT</span>
        </h1>
        <p className="text-2xl md:text-3xl font-bold text-yellow-300 mb-8 font-headline">
          VIRALIZA SEUS VÍDEOS DE GRAU EM MINUTOS
        </p>
        <div className="bg-red-600 border-4 border-yellow-400 rounded-2xl p-6 mb-8 transform rotate-1">
          <div className="text-sm font-bold text-yellow-300 mb-2">DE R$49,90 POR APENAS</div>
          <div className="text-6xl md:text-8xl font-black text-white mb-2 font-headline">
            R$9<span className="text-4xl">,90</span>
          </div>
          <div className="text-xl font-bold text-yellow-300">ACESSO VITALÍCIO • SEM MENSALIDADE</div>
        </div>
        <button className="w-full md:w-auto bg-gradient-to-r from-yellow-400 to-red-500 text-black px-12 py-6 rounded-full text-2xl font-black shadow-2xl hover:scale-105 transform transition mb-4 border-4 border-white">
          <Flame className="inline w-8 h-8 mr-3" />
          QUERO VIRALIZAR MEUS GRAU
        </button>
        <CountdownTimer className="text-lg" iconClassName="w-6 h-6" />
      </div>
    </section>
  );
}
