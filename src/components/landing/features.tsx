import { Play, Zap, Flame, MessageCircle, Crown, Smartphone } from "lucide-react";

const features = [
  {
    icon: Play,
    title: "+30 TEMPLATES PRONTOS",
    description: "Cola seu vídeo e tá feito. Efeitos profissionais em 2 cliques.",
  },
  {
    icon: Zap,
    title: "EFEITOS DE IMPACTO",
    description: "Glitch, zoom, blur, pancada seca. Aqueles cortes que chamam atenção.",
  },
  {
    icon: Flame,
    title: "PACK DE ÁUDIO BRABO",
    description: "Funk pesado, motor acelerando, corte seco sincronizado.",
  },
  {
    icon: MessageCircle,
    title: "LEGENDAS AUTOMÁTICAS",
    description: "Estilo quebrada, aquelas frases de impacto que viralizam.",
  },
  {
    icon: Crown,
    title: "MOLDURAS PRA THUMB",
    description: "Capa pronta pra deixar seu vídeo irresistível no feed.",
  },
  {
    icon: Smartphone,
    title: "TUTORIAL COMPLETO",
    description: "Passo a passo de como aplicar tudo, mesmo sendo iniciante.",
  },
];

export default function Features() {
  return (
    <section className="py-16 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline">
          <span className="text-red-500">O QUE VEM</span> <span className="text-yellow-400">NO PACK?</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-gradient-to-br from-red-900 to-black border-2 border-yellow-400 rounded-xl p-6 hover:scale-105 transform transition">
              <feature.icon className="w-12 h-12 text-yellow-400 mb-4" />
              <h3 className="text-xl font-black text-yellow-300 mb-2 font-headline">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
