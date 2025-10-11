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
import { ArrowDown, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import GiveawayTestimonials from "@/components/landing/giveaway-testimonials";
import VerticalScroll from "@/components/landing/vertical-scroll";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white animated-gradient">
      <AlertBar />
      <Hero />
      <VerticalScroll />
      <div className="main-content">
        <Problems />
        <Different />
        <InsidePack />
        <div className="text-white text-center font-bold text-lg md:text-xl py-12 flex flex-col items-center gap-2 px-4">
          <span>Faz sentido, né? Agora veja na <span className="text-purple-400">prática</span> tudo que vai receber:</span>
          <ArrowDown className="w-6 h-6 text-purple-500 animate-bounce" />
        </div>
        <WhatYouGet />
        <div className="text-white text-center font-bold text-lg md:text-xl py-12 flex flex-col items-center gap-2 px-4">
          <span>E se você pegar hoje, ainda leva tudo isso aqui de <span className="text-purple-400">presente</span>:</span>
          <ArrowDown className="w-6 h-6 text-purple-500 animate-bounce" />
        </div>
        <Bonuses />
        <div className="text-white text-center font-bold text-lg md:text-xl py-12 flex flex-col items-center gap-2 px-4">
          <span>E além de tudo isso, só hoje você concorre a um <span className="text-purple-400">prêmio exclusivo</span>:</span>
          <ArrowDown className="w-6 h-6 text-purple-500 animate-bounce" />
        </div>
        <Giveaway />
        <GiveawayTestimonials />
        <Testimonials />
        <Guarantee />
        <div className="text-white text-center font-bold text-xl md:text-2xl pt-16 pb-8 max-w-2xl mx-auto flex flex-col items-center gap-2 px-4">
          <span>Agora que você viu tudo que vai receber, só falta <span className="text-purple-400">uma coisa</span>:</span>
          <ArrowDown className="w-6 h-6 text-purple-500 animate-bounce" />
        </div>
        <FinalOffer />
        <div className="py-16 px-4 text-center">
          <HelpCircle className="w-10 h-10 text-purple-400 mx-auto mb-4"/>
          <h3 className="text-2xl md:text-3xl font-black text-white mb-4 font-headline uppercase">Ainda tem alguma <span className="text-purple-400">dúvida</span>?</h3>
          <p className="text-purple-200 mb-8 max-w-xl mx-auto">Relaxe. Logo abaixo você encontra as respostas para as perguntas mais comuns. Se a sua não estiver ali, é só clicar no botão e garantir seu acesso.</p>
          <Button size="lg" asChild className="w-full md:w-auto bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-lg hover:scale-105 transform transition h-auto py-4 px-8 animated-glow">
              <Link href="#final-offer">
                QUERO LIBERAR MEU PACK AGORA
              </Link>
          </Button>
        </div>
        <Faq />
        <Footer />
      </div>
      <CtaMobile />
    </div>
  );
}
