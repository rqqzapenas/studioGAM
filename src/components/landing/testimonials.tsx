"use client"
import Image from "next/image";
import { Star, CheckCircle } from "lucide-react";
import React from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";


const testimonials = [
  {
    name: "@guilherme.grau",
    image: "https://i.postimg.cc/zGwszkvT/1-1-473x1024.png",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "jsferraz",
    image: "https://i.postimg.cc/P5bgXMJ5/6-473x1024.png",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "erickfabio",
    image: "https://i.postimg.cc/dVRbs930/8-473x1024.png",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "nelsonandrande",
    image: "https://i.postimg.cc/ht8kD0vj/7-473x1024.png",
    imageHint: "testimonial message screenshot"
  }
];

const Rating = () => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-5 h-5 text-purple-400" fill="currentColor" />
    ))}
  </div>
);

const VerifiedBadge = () => (
  <div className="relative inline-block ml-2">
    <CheckCircle className="w-5 h-5 text-white" fill="#3897f0" />
  </div>
);


const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => (
  <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 flex flex-col h-full w-full flex-shrink-0 transition-all hover:shadow-2xl hover:border-purple-300">
    <div className="relative w-full aspect-[9/16] mb-4 rounded-md overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.5)] border-2 border-purple-700">
      <Image
        src={testimonial.image}
        alt={`Depoimento de ${testimonial.name}`}
        fill
        className="object-contain"
        data-ai-hint={testimonial.imageHint}
      />
    </div>
    <div className="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-gray-200">
      <div className="flex items-center">
        <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
        <VerifiedBadge />
      </div>
      <div className="flex-shrink-0">
        <Rating />
      </div>
    </div>
  </div>
);


export default function Testimonials() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <section className="py-20 bg-gray-100 section-transition-top overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline text-gray-900 uppercase tracking-wider px-4">
          Depoimentos <span className="text-purple-600">Reais</span>
        </h2>
        <Carousel 
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[plugin.current]}
            className="w-full"
          >
          <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={`${testimonial.name}-${index}`} className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                  <div className="p-1 h-full">
                    <TestimonialCard testimonial={testimonial} />
                  </div>
                </CarouselItem>
              ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
