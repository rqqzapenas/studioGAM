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

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white animated-gradient">
      <AlertBar />
      <Hero />
      <Problems />
      <Promise />
      <Different />
      <InsidePack />
      <Benefits />
      <WhatYouGet />
      <Bonuses />
      <Giveaway />
      <Testimonials />
      <Guarantee />
      <FinalOffer />
      <Faq />
      <Footer />
      <CtaMobile />
    </div>
  );
}
