import Image from "next/image";
import { Star, MessageSquareQuote, CheckCircle } from "lucide-react";

const testimonials = [
  {
    name: "@guilherme.grau",
    image: "https://i.postimg.cc/zGwszkvT/1-1-473x1024.png",
    avatar: "https://i.imgur.com/iL5QgdI.jpg",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "@mari.videos",
    image: "https://i.postimg.cc/P5bgXMJ5/6-473x1024.png",
    avatar: "https://i.imgur.com/CtCs9KT.jpg",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "@pedrindograu",
    image: "https://i.postimg.cc/dVRbs930/8-473x1024.png",
    avatar: "https://i.imgur.com/Vknr9LK.jpg",
    imageHint: "testimonial message screenshot"
  },
  {
    name: "@jotaviral",
    image: "https://i.postimg.cc/ht8kD0vj/7-473x1024.png",
    avatar: "https://i.imgur.com/2OkUG6J.jpg",
    imageHint: "testimonial message screenshot"
  },
];

const Rating = () => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-5 h-5 text-purple-400" fill="currentColor" />
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-gray-100 section-transition-top">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline text-gray-900 uppercase tracking-wider">
          Depoimentos <span className="text-purple-600">Reais</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 flex flex-col h-full transition-all hover:shadow-2xl hover:border-purple-300">
                <div className="relative w-full aspect-[9/16] mb-4 rounded-md overflow-hidden">
                  <Image 
                    src={testimonial.image}
                    alt={`Depoimento de ${testimonial.name}`}
                    fill
                    className="object-contain"
                    data-ai-hint={testimonial.imageHint}
                  />
                </div>
                <div className="mt-auto flex items-center gap-4 pt-4 border-t border-gray-200">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-full object-cover border-2 border-purple-400"
                      data-ai-hint="profile portrait"
                    />
                  <div className="flex-grow">
                    <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                    <div className="flex items-center gap-2 text-sm text-green-600 font-semibold">
                      <CheckCircle className="w-4 h-4"/>
                      <span>Usuário Verificado</span>
                    </div>
                  </div>
                   <Rating />
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
