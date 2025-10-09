import AlertBar from "@/components/landing/alert-bar";
import Benefits from "@/components/landing/benefits";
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
import WhatYouGet from "@/components/landing/what-you-get";
import Giveaway from "@/components/landing/giveaway";
import { ArrowDown } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white animated-gradient">
      <AlertBar />
      <Hero />
      <Problems />
      <Promise />
      <Different />
      <InsidePack />
      <div className="text-white text-center font-bold text-xl py-12 flex flex-col items-center gap-2">
        <span>E além de tudo isso, você ainda leva mais vantagens</span>
        <ArrowDown className="w-6 h-6 animate-bounce" />
      </div>
      <Benefits />
      <div className="text-white text-center font-bold text-xl py-12 flex flex-col items-center gap-2">
        <span>Você não tá comprando só arquivos. Você tá entrando num movimento viral.</span>
        <ArrowDown className="w-6 h-6 animate-bounce" />
      </div>
      <WhatYouGet />
       <div className="text-white text-center font-bold text-xl py-12">
        Já seria bom demais com só isso, mas você ainda vai ganhar mais:
      </div>
      <Bonuses />
      <Giveaway />
      <div className="text-white text-center font-bold text-xl pt-16 pb-8">
        E quem já entrou no Pack, tá falando isso aqui &gt;&gt;
      </div>
      <Testimonials />
      <Guarantee />
      <div className="text-white text-center font-bold text-2xl pt-16 pb-8 max-w-2xl mx-auto">
        Agora que você viu tudo que vai receber, só falta uma coisa:
      </div>
      <FinalOffer />
      <Faq />
      <Footer />
      <CtaMobile />
    </div>
  );
}