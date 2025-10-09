import { Download, Users, CheckCircle } from "lucide-react";
import CountdownTimer from "./countdown-timer";

export default function FinalCTA() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-black via-red-950 to-black">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-red-600 border-4 border-yellow-400 rounded-2xl p-8 mb-8">
          <div className="text-yellow-300 font-bold mb-4 flex items-center justify-center gap-2">
            <Users className="w-6 h-6" />
            RESTAM APENAS 47 VAGAS HOJE
          </div>
          <div className="text-5xl md:text-7xl font-black text-white mb-4 font-headline">R$9,90</div>
          <div className="text-xl text-yellow-300 font-bold">ACESSO IMEDIATO APÓS PAGAMENTO</div>
        </div>
        <button className="w-full bg-gradient-to-r from-yellow-400 to-red-500 text-black px-12 py-8 rounded-full text-3xl font-black shadow-2xl hover:scale-105 transform transition mb-6 border-4 border-white animate-pulse font-headline">
          <Download className="inline w-10 h-10 mr-3" />
          DESBLOQUEAR AGORA
        </button>
        <CountdownTimer className="text-xl mb-6" iconClassName="w-7 h-7" text="TEMPO ESGOTANDO" />
        <div className="flex items-center justify-center gap-2 text-green-400 font-semibold">
          <CheckCircle className="w-5 h-5" />
          PAGAMENTO 100% SEGURO
        </div>
      </div>
    </section>
  );
}
