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
      <Different />
      <InsidePack />
      <div className="text-white text-center font-bold text-xl py-12 flex flex-col items-center gap-2">
        <span>Faz sentido, né? Agora veja na <span className="text-purple-400">prática</span> tudo que vai receber:</span>
        <ArrowDown className="w-6 h-6 text-purple-500 animate-bounce" />
      </div>
      <WhatYouGet />
      <div className="text-white text-center font-bold text-xl py-12 flex flex-col items-center gap-2">
        <span>E se você pegar hoje, ainda leva tudo isso aqui de <span className="text-purple-400">presente</span>:</span>
        <ArrowDown className="w-6 h-6 text-purple-500 animate-bounce" />
      </div>
      <Bonuses />
      <Giveaway />
      <Testimonials />
      <div className="text-white text-center font-bold text-2xl pt-16 pb-8 max-w-2xl mx-auto flex flex-col items-center gap-2">
        <span>Agora que você viu tudo que vai receber, só falta <span className="text-purple-400">uma coisa</span>:</span>
        <ArrowDown className="w-6 h-6 text-purple-500 animate-bounce" />
      </div>
      <Guarantee />
      <FinalOffer />
      <Faq />
      <Footer />
      <CtaMobile />
    </div>
  );
}
