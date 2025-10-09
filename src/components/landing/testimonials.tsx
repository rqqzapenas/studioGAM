import Image from "next/image";
import { Star, MessageSquareQuote, CheckCircle } from "lucide-react";

const testimonials = [
  {
    name: "@guilherme.grau",
    quote: "Postei com esse pack e bati 8K views em 12h. Insano!",
    avatar: "https://i.imgur.com/iL5QgdI.jpg"
  },
  {
    name: "@mari.videos",
    quote: "Nem sabia editar direito, agora parece que tenho um produtor pessoal. A qualidade é outra.",
    avatar: "https://i.imgur.com/CtCs9KT.jpg"
  },
  {
    name: "@pedrindograu",
    quote: "Meu vídeo foi repostado por 3 páginas grandes na primeira semana. Recomendo demais!",
    avatar: "https://i.imgur.com/Vknr9LK.jpg"
  },
  {
    name: "@jotaviral",
    quote: "O pack se pagou 10x no primeiro mês só com a monetização que eu não conseguia antes.",
    avatar: "https://i.imgur.com/2OkUG6J.jpg"
  },
  {
    name: "@rafa.do.grau",
    quote: "A comunidade no Telegram já vale o preço. Dicas de ouro todo dia.",
    avatar: "https://picsum.photos/seed/rafa/56/56"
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {testimonials.slice(0, 3).map((testimonial) => (
              <div key={testimonial.name} className="bg-white rounded-xl p-8 shadow-lg border border-gray-200 flex flex-col h-full transition-all hover:shadow-2xl hover:border-purple-300">
                <MessageSquareQuote className="w-10 h-10 text-purple-500 mb-4"/>
                <p className="text-gray-700 font-medium text-lg leading-relaxed flex-grow">{testimonial.quote}</p>
                <div className="mt-6 flex items-center gap-4 pt-6 border-t border-gray-200">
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
         <div className="grid md:grid-cols-2 gap-8 mt-8 items-start">
             {testimonials.slice(3).map((testimonial) => (
              <div key={testimonial.name} className="bg-white rounded-xl p-8 shadow-lg border border-gray-200 flex flex-col h-full transition-all hover:shadow-2xl hover:border-purple-300">
                <MessageSquareQuote className="w-10 h-10 text-purple-500 mb-4"/>
                <p className="text-gray-700 font-medium text-lg leading-relaxed flex-grow">{testimonial.quote}</p>
                <div className="mt-6 flex items-center gap-4 pt-6 border-t border-gray-200">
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
