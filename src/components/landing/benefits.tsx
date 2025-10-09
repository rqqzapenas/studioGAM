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
    <section className="py-16 px-4 bg-black/50 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline text-gray-100">
          O QUE VOCÊ VAI CONSEGUIR FAZER COM ESSE PACK:
        </h2>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-4 bg-purple-900/40 border border-purple-700 rounded-xl p-4 transition-all hover:bg-purple-800/60 hover:scale-105">
              <benefit.icon className="w-10 h-10 text-blue-400 flex-shrink-0" />
              <p className="text-lg font-semibold text-gray-200">{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
