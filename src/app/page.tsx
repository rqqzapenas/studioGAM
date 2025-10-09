import AlertBar from "@/components/landing/alert-bar";
import Bonuses from "@/components/landing/bonuses";
import CtaMobile from "@/components/landing/cta-mobile";
import Different from "@/components/landing/different";
import Faq from "@/components/landing/faq";
import FinalOffer from "@/components/landing/final-offer";
import Footer from "@/components/landing/footer";
import Guarantee from "@/components/landing/guarantee";
import Hero from "@/components/landing/hero";
import InsidePack from "@/components/landing/inside-pack";
import Problems from "@/components/landing/problems";
import Promise from "@/components/landing/promise";
import Testimonials from "@/components/landing/testimonials";
import Giveaway from "@/components/landing/giveaway";
import WhatYouGet from "@/components/landing/what-you-get";
import { ArrowDown } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white animated-gradient">
      <AlertBar />
      <Hero />
      <Problems />
      <div className="text-center text-xl font-bold text-purple-400 mt-10 flex flex-col items-center gap-2">
        <span>Se você se identificou com isso, então se prepara porque…</span>
        <ArrowDown className="w-6 h-6 text-purple-500" />
      </div>
      <Promise />
      <div className="text-center text-xl font-bold text-purple-400 mt-10 animate-bounce flex flex-col items-center gap-2">
        <span className="mb-2">Olha por que isso aqui é tão diferente de tudo que já viu</span>
        <ArrowDown className="w-6 h-6" />
      </div>
      <Different />
      <InsidePack />
      <div className="text-white text-center font-bold text-xl py-12 flex flex-col items-center gap-2">
        <span>Você não tá comprando só arquivos. Você tá entrando num <span className="text-purple-400">movimento viral</span>.</span>
        <ArrowDown className="w-6 h-6 animate-bounce" />
      </div>
      <div className="text-center text-xl font-bold text-purple-400 mt-10 flex flex-col items-center gap-2">
        <span>Tá fazendo sentido, né? Agora olha o que <span className="text-purple-400">exatamente</span> você vai receber:</span>
        <ArrowDown className="w-6 h-6 text-purple-500" />
      </div>
      <WhatYouGet />
      <div className="text-white text-center font-bold text-xl py-12 flex flex-col items-center gap-2">
        <span>E se você pegar hoje, ainda leva tudo isso aqui de <span className="text-purple-400">presente</span>:</span>
        <ArrowDown className="w-6 h-6 text-purple-500" />
      </div>
      <Bonuses />
      <Giveaway />
      <Testimonials />
      <div className="text-white text-center font-bold text-2xl pt-16 pb-8 max-w-2xl mx-auto flex flex-col items-center gap-2">
        <span>Agora que você viu tudo que vai receber, só falta <span className="text-purple-400">uma coisa</span>:</span>
        <ArrowDown className="w-6 h-6 text-purple-500" />
      </div>
      <Guarantee />
      <FinalOffer />
      <Faq />
      <Footer />
      <CtaMobile />
    </div>
  );
}
