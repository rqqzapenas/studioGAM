import Image from "next/image";
import { Star, CheckCircle } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const testimonials = [
  {
    name: "@guilherme.grau",
    image: "https://i.postimg.cc/zGwszkvT/1-1-473x1024.png",
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-1')?.imageUrl || '',
    imageHint: "testimonial message screenshot"
  },
  {
    name: "jsferraz",
    image: "https://i.postimg.cc/P5bgXMJ5/6-473x1024.png",
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-2')?.imageUrl || '',
    imageHint: "testimonial message screenshot"
  },
  {
    name: "erickfabio",
    image: "https://i.postimg.cc/dVRbs930/8-473x1024.png",
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-3')?.imageUrl || '',
    imageHint: "testimonial message screenshot"
  },
  {
    name: "nelsonandrande",
    image: "https://i.postimg.cc/ht8kD0vj/7-473x1024.png",
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-4')?.imageUrl || '',
    imageHint: "testimonial message screenshot"
  },
  {
    name: "Lucas Almeida",
    image: "https://i.postimg.cc/fbbpZtPC/image.png",
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-5')?.imageUrl || '',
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

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => (
  <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 flex flex-col h-full w-[300px] sm:w-[350px] flex-shrink-0 transition-all hover:shadow-2xl hover:border-purple-300">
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
      {testimonial.avatar && (
        <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={56}
            height={56}
            className="w-14 h-14 rounded-full object-cover border-2 border-purple-400"
            data-ai-hint="profile portrait"
        />
      )}
      <div className="flex-grow">
        <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
        <div className="flex items-center gap-2 text-sm text-green-600 font-semibold">
          <CheckCircle className="w-4 h-4" />
          <span>Usuário Verificado</span>
        </div>
      </div>
      <div className="flex-shrink-0">
        <Rating />
      </div>
    </div>
  </div>
);


export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-100 section-transition-top overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline text-gray-900 uppercase tracking-wider px-4">
          Depoimentos <span className="text-purple-600">Reais</span>
        </h2>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
            <div className="flex min-w-full animate-scroll-loop items-stretch gap-8">
                {[...testimonials, ...testimonials].map((testimonial, index) => (
                    <TestimonialCard key={`${testimonial.name}-${index}`} testimonial={testimonial} />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
