import { Smartphone, Music, Scissors, Brain, Rocket, Hand, ArrowDown } from "lucide-react";

const points = [
    { icon: Scissors, text: "+200 Templates com zoom, cortes e glitch que prendem o olho em 1 segundo" },
    { icon: Music, text: "+120 Músicas testadas que não derrubam o vídeo nem perdem alcance" },
    { icon: Smartphone, text: "+80 Frases e figurinhas que forçam comentário e like" },
    { icon: Brain, text: "Scripts + Hashtags prontos que quebram o algoritmo e aumentam entrega" },
    { icon: Rocket, text: "Lista de páginas certas pra repost com chance real de viral" },
    { icon: Hand, text: "Totalmente plug & play: edite direto do celular, com CapCut grátis" },
];

export default function Different() {
  return (
    <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
            <div className="text-center text-xl font-bold text-white mt-10 flex flex-col items-center gap-2 mb-8">
              <span>Se você se identificou com isso, então se prepara <span className="text-purple-400">porque</span>…</span>
              <ArrowDown className="w-6 h-6 text-purple-500 animate-bounce" />
            </div>
            <h2 className="text-white text-3xl md:text-4xl font-black text-center leading-snug font-headline uppercase">
                COM O <span className="text-purple-400">PACK VIRAL 244</span>, VOCÊ SÓ ENTRA NO APP<br />
                E JÁ POSTA PRONTO.
            </h2>
            <p className="text-center text-lg mt-4 text-white/70 max-w-2xl mx-auto">
                Tudo já vem pronto. Você só cola, posta e viraliza. Mesmo se só tiver o CapCut gratuito no celular.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-12">
                {points.map((point, index) => (
                    <div key={index} className="flex items-start gap-4 p-5 rounded-lg bg-gradient-to-br from-purple-900/20 to-black/30 border border-purple-800/50 backdrop-blur-sm transition-all hover:border-purple-600 hover:bg-purple-900/40">
                        <point.icon className="w-7 h-7 text-purple-400 flex-shrink-0 mt-1" />
                        <p className="text-lg text-gray-300">{point.text}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}
