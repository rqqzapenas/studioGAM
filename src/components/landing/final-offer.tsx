"use client";

import { Button } from "../ui/button";
import CountdownTimer from "./countdown-timer";
import { Check, Star, X, Gift, Infinity, ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function FinalOffer() {
  const [finalUrlPlanoBasico, setFinalUrlPlanoBasico] = useState("https://seguropagamentos.com.br/packviral244");
  const [finalUrlPlanoCompleto, setFinalUrlPlanoCompleto] = useState("https://seguropagamentos.com.br/packviral244completo");

  useEffect(() => {
    // This code runs only on the client side, ensuring window and localStorage are available.
    const storedUtmParams = JSON.parse(localStorage.getItem("utmify_params") || "{}");
    const query = new URLSearchParams(storedUtmParams).toString();

    if (query) {
      setFinalUrlPlanoBasico(`https://seguropagamentos.com.br/packviral244?${query}`);
      setFinalUrlPlanoCompleto(`https://seguropagamentos.com.br/packviral244completo?${query}`);
    }
  }, []);

  return (
    <section id="final-offer" className="py-20 px-4 scroll-mt-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-6xl font-black text-white mb-2 font-headline uppercase tracking-widest">Oferta <span className="text-purple-400">Final</span></h2>
        <p className="text-white font-bold text-base md:text-lg mb-2">⚡ Oferta válida para as <span className="text-purple-400">próximas 47 vagas</span> disponíveis.</p>
        <CountdownTimer />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 items-stretch">
            {/* Plano Básico */}
            <div className="border-2 border-purple-800/80 rounded-2xl p-6 flex flex-col bg-black/40 backdrop-blur-sm text-gray-400 transition-all hover:border-purple-700">
                <h3 className="text-xl md:text-2xl font-bold mb-4">Plano Básico</h3>
                <div className="text-3xl md:text-4xl font-black text-gray-500 mb-4">
                    R$17<span className="text-xl md:text-2xl">,90</span>
                </div>
                <p className="mb-6 flex-grow text-gray-300 text-sm md:text-base">Apenas o Pack Viral com os templates e materiais de edição.</p>
                <ul className="text-left space-y-3 mb-8 text-sm md:text-base">
                    <li className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <span>Pack Viral PRO (+200 templates)</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <span className="line-through">Bônus Exclusivos</span>
                    </li>
                     <li className="flex items-center gap-3">
                        <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <span className="line-through">Sorteio do Capacete</span>
                    </li>
                     <li className="flex items-center gap-3">
                        <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <span className="line-through">Acesso Vitalício</span>
                    </li>
                </ul>
                <Button variant="outline" asChild className="w-full mt-auto border-gray-600 text-gray-400 hover:bg-gray-800 hover:text-white">
                  <Link href={finalUrlPlanoBasico}>
                    Assinar Plano Básico
                  </Link>
                </Button>
                <p className="text-xs text-center mt-3 text-purple-400/70 hidden md:flex items-center justify-center gap-1">
                  O plano Completo é mais vantajoso. Confira ao lado <ArrowRight className="w-3 h-3"/>
                </p>
                 <p className="text-xs text-center mt-3 text-purple-400/70 flex md:hidden items-center justify-center gap-1">
                  O plano Completo é mais vantajoso. Confira abaixo <ArrowDown className="w-3 h-3"/>
                </p>
            </div>

            {/* Plano Completo */}
            <div className="border-2 border-purple-500 rounded-2xl p-6 flex flex-col bg-gradient-to-br from-purple-900/50 to-purple-800/40 backdrop-blur-md relative shadow-[0_0_35px_rgba(168,85,247,0.6)]">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-500 text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                    <Star className="w-4 h-4 text-yellow-300" fill="currentColor" />
                    RECOMENDADO
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-purple-300 mb-4 uppercase tracking-wider">Plano Completo</h3>
                <div className="mb-4">
                    <span className="text-xl md:text-2xl text-red-500 line-through mr-2">de R$197</span>
                    <div className="text-5xl md:text-6xl font-black text-white inline-block">
                        R$27<span className="text-3xl md:text-4xl">,90</span>
                    </div>
                </div>
                <p className="text-purple-200 mb-6 flex-grow text-sm md:text-base">Acesso completo ao Pack PRO + Todos os Bônus + Acesso vitalício.</p>
                <ul className="text-left space-y-3 text-white mb-8 text-sm md:text-base">
                     <li className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <span>Pack Viral PRO (+200 templates)</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Star className="w-5 h-5 text-yellow-300 flex-shrink-0" fill="currentColor"/>
                        <span>Bônus: CapCut PRO Vitalício</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Star className="w-5 h-5 text-yellow-300 flex-shrink-0" fill="currentColor"/>
                        <span>Bônus: Pack com +120 Áudios Virais</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Star className="w-5 h-5 text-yellow-300 flex-shrink-0" fill="currentColor"/>
                        <span>Bônus: Manual da Moto</span>
                    </li>
                     <li className="flex items-center gap-3">
                        <Star className="w-5 h-5 text-yellow-300 flex-shrink-0" fill="currentColor"/>
                        <span>Bônus: +300 Figurinhas de Grau</span>
                    </li>
                    <li className="flex items-center gap-3 bg-purple-500/30 text-yellow-300 rounded-md p-2 -mx-2 border border-purple-500 shadow-inner" style={{textShadow: '0 0 8px rgba(250, 204, 21, 0.7)'}}>
                        <Gift className="w-5 h-5 text-yellow-300 flex-shrink-0"/>
                        <span className="font-bold">Participa do Sorteio do Capacete</span>
                    </li>
                     <li className="flex items-center gap-3 mt-3">
                        <Infinity className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <span>Acesso Vitalício e Atualizações</span>
                    </li>
                </ul>
                <Button asChild className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-lg md:text-xl hover:scale-105 transform transition h-auto py-4 animated-glow mt-auto">
                    <Link href={finalUrlPlanoCompleto}>QUERO LIBERAR MEU PACK AGORA</Link>
                </Button>
                 <p className="text-xs text-center mt-3 text-purple-300/80">Pagamento único. Acesso imediato.</p>
            </div>
        </div>
      </div>
    </section>
  );
}

    