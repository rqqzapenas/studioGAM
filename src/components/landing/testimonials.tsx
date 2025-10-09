import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "@guilherme.grau",
    quote: "“Postei com esse pack e bati 8K views em 12h”",
    avatar: "https://i.imgur.com/iL5QgdI.jpg"
  },
  {
    name: "@mari.videos",
    quote: "“Nem sabia editar, agora parece que tenho produtor”",
    avatar: "https://i.imgur.com/CtCs9KT.jpg"
  },
  {
    name: "@pedrindograu",
    quote: "“Meu vídeo foi repostado por 3 páginas grandes”",
    avatar: "https://i.imgur.com/Vknr9LK.jpg"
  },
  {
    name: "@jotaviral",
    quote: "“O pack já pagou 10x o que investi”",
    avatar: "https://i.imgur.com/2OkUG6J.jpg"
  },
];

const Rating = () => (
  <div className="flex gap-1 mt-3">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" />
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="py-16 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline">
          <span className="text-red-500">DEPOIMENTOS</span> <span className="text-yellow-400">REAIS</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="bg-gray-900 border-2 border-red-600 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  <div>
                    <div className="font-bold text-yellow-300">{testimonial.name}</div>
                  </div>
                </div>
                <p className="text-white font-semibold text-lg">{testimonial.quote}</p>
                <Rating />
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
