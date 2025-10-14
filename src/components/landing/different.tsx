import { Smartphone, Music, Scissors, Brain, Rocket, Hand, ArrowDown } from "lucide-react";
import Image from "next/image";

const points = [
    { icon: Scissors, text: <span>+200 <strong>Templates Prontos</strong>: É só colar seu vídeo e pronto. Os efeitos de zoom e os cortes que deixam o vídeo <strong className="text-purple-400">impactante</strong> já estão configurados.</span> },
    { icon: Music, text: <span>+120 <strong>Músicas em Alta</strong>: As faixas que estão estourando, sem risco do TikTok ou Instagram <strong className="text-purple-400">silenciar seu vídeo</strong>.</span> },
    { icon: Smartphone, text: <span>+80 <strong>Figurinhas e Frases de Efeito</strong>: Para você adicionar nos vídeos, gerar comentários e deixar seu conteúdo <strong className="text-purple-400">mais dinâmico</strong>.</span> },
    { icon: Brain, text: <span>As # que <strong>Engajam de Verdade</strong>: O segredo para não flopar e fazer o algoritmo <strong className="text-purple-400">trabalhar para você</strong>.</span> },
    { icon: Rocket, text: <span>Lista com as <strong>Páginas de Repost Certas</strong>: Os contatos que vão fazer seu vídeo <strong className="text-purple-400">rodar a internet</strong>.</span> },
    { icon: Hand, text: <span>Tudo pelo <strong>Celular e de Graça</strong>: Esqueça o computador. É só o CapCut que você já tem aí. <strong className="text-purple-400">Sem gastar 1 real a mais</strong>.</span> },
];

export default function Different() {
  return (
    <section className="py-16 px-4">
        <div className="mx-auto">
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
            <div className="w-full max-w-[800px] mx-auto my-10 shadow-[0_0_30px_rgba(168,85,247,0.5)] rounded-lg overflow-hidden border-2 border-purple-700">
                <Image
                    src="https://i.postimg.cc/wMMbW53x/topicoantesxdepois.webp"
                    alt="Demonstração do Pack Viral 244"
                    width={800}
                    height={450}
                    className="w-full h-auto"
                    data-ai-hint="video editing demonstration"
                />
            </div>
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
