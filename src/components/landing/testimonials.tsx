import Image from "next/image";
import { Flame } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const testimonials = [
  {
    id: "testimonial-1",
    name: "@motoka_sp",
    views: "12.3K visualizações",
    quote: "\"Postei com esse pack e bati 12K em 1h mano\"",
  },
  {
    id: "testimonial-2",
    name: "@graubrabo021",
    views: "8.7K visualizações",
    quote: "\"Os mlk tão achando q sou editor profissa kkkkk\"",
  },
  {
    id: "testimonial-3",
    name: "@wheeling_rj",
    views: "15.1K visualizações",
    quote: "\"@motokalokorj me repostou depois que usei\"",
  },
  {
    id: "testimonial-4",
    name: "@quebrada_grau",
    views: "21.5K visualizações",
    quote: "\"Meu vídeo mais viral saiu desse pack slk\"",
  },
];

const Rating = () => (
  <div className="flex gap-1 mt-3">
    {[...Array(5)].map((_, i) => (
      <Flame key={i} className="w-5 h-5 text-red-500" fill="currentColor" />
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="py-16 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline">
          <span className="text-red-500">QUEM USOU</span> <span className="text-yellow-400">JÁ VIRALIZOU</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => {
            const image = PlaceHolderImages.find(p => p.id === testimonial.id);
            return (
              <div key={testimonial.name} className="bg-gray-900 border-2 border-red-600 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div>
                    <div className="font-bold text-yellow-300">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.views}</div>
                  </div>
                </div>
                <p className="text-white font-semibold">{testimonial.quote}</p>
                <Rating />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
