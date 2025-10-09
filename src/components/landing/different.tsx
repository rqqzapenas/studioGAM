import { Smartphone, Music, Scissors, Brain, Rocket, Hand, ArrowDown } from "lucide-react";

const points = [
    { icon: Scissors, text: <span>+200 <strong>Templates Prontos</strong>: Efeitos de zoom, cortes e glitch que transformam seu vídeo amador em uma produção <strong className="text-purple-400">viral</strong> em segundos.</span> },
    { icon: Music, text: <span>+120 <strong>Músicas em Alta</strong>: Áudios testados que <strong className="text-purple-400">aumentam o alcance</strong> e não silenciam seu vídeo depois de postado.</span> },
    { icon: Smartphone, text: <span>+80 <strong>Stickers e Frases de Impacto</strong>: Elementos que geram polêmica, forçam <strong className="text-purple-400">comentários e likes</strong>, e dão a personalidade que faltava.</span> },
    { icon: Brain, text: <span>Scripts e Hashtags <strong>Anti-Flop</strong>: Copie e cole os segredos do algoritmo para <strong className="text-purple-400">aumentar a entrega</strong> e aparecer na For You.</span> },
    { icon: Rocket, text: <span>Lista Secreta de <strong>Páginas de Repost</strong>: As páginas que realmente repostam e te dão o palco para um <strong className="text-purple-400">viral imediato</strong>.</span> },
    { icon: Hand, text: <span>100% <strong>Pelo Celular</strong>: Edite tudo direto no CapCut grátis. É tão <strong className="text-purple-400">plug & play</strong> que até quem nunca editou consegue.</span> },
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
