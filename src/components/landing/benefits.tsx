import { Rocket, Clapperboard, Star, Crown, Users } from "lucide-react";

const benefits = [
  {
    icon: Clapperboard,
    text: "Criar vídeos de grau com qualidade profissional, direto do celular",
  },
  {
    icon: Star,
    text: "Postar com estética de influenciador",
  },
  {
    icon: Crown,
    text: "Conseguir repost em páginas grandes",
  },
  {
    icon: Rocket,
    text: "Viralizar mais rápido",
  },
  {
    icon: Users,
    text: "Ser reconhecido na quebrada por seus vídeos",
  },
];

export default function Benefits() {
  return (
    <section className="py-16 px-4 bg-black/30 section-transition-top">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline text-gray-100 uppercase tracking-wider">
          O que você vai conseguir fazer com esse pack
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-4 bg-gray-900/50 border border-purple-800 rounded-xl p-8 transition-all hover:bg-purple-900/60 hover:scale-105 hover:border-purple-400 backdrop-blur-sm shadow-lg">
              <benefit.icon className="w-12 h-12 text-purple-400 flex-shrink-0 mb-2" />
              <p className="text-lg font-semibold text-gray-200 leading-relaxed">{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}