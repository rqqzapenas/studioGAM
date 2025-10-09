import AlertBar from "@/components/landing/alert-bar";
import Bonuses from "@/components/landing/bonuses";
import Faq from "@/components/landing/faq";
import Features from "@/components/landing/features";
import FinalCTA from "@/components/landing/final-cta";
import Footer from "@/components/landing/footer";
import Hero from "@/components/landing/hero";
import Stats from "@/components/landing/stats";
import Testimonials from "@/components/landing/testimonials";
import ThumbnailGenerator from "@/components/landing/thumbnail-generator";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <AlertBar />
      <Hero />
      <Stats />
      <Features />
      <ThumbnailGenerator />
      <Bonuses />
      <Testimonials />
      <FinalCTA />
      <Faq />
      <Footer />
    </div>
  );
}
