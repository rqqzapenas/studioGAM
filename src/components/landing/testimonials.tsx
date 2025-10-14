"use client"
import Image from "next/image";
import { Star, CheckCircle } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";


const testimonials = [
  {
    name: "@depoimento.insta.1",
    image: "https://i.postimg.cc/4dBSb24C/depinsta01.webp",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "@depoimento.insta.2",
    image: "https://i.postimg.cc/262KF9kP/depinsta02.webp",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "@depoimento.insta.3",
    image: "https://i.postimg.cc/JnP2cY7V/depinsta03.webp",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "Depoimento WhatsApp 1",
    image: "https://i.postimg.cc/x88FsG8W/depzap01.webp",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "Depoimento WhatsApp 2",
    image: "https://i.postimg.cc/sxx0nP1d/depzap02.webp",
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
  <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 flex flex-col h-full w-[300px] flex-shrink-0 mx-4">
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
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-20 bg-gray-100 section-transition-top overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline text-gray-900 uppercase tracking-wider px-4">
          Depoimentos <span className="text-purple-600">Reais</span>
        </h2>
        <div
          className="scroll-loop-horizontal"
        >
          <div className="scroll-content-horizontal">
            {duplicatedTestimonials.map((testimonial, index) => (
              <TestimonialCard key={`${testimonial.name}-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
