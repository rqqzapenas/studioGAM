import { Gift, Sparkles } from "lucide-react";

const bonuses = [
    { text: "100 Figurinhas Virais de Grau: Os memes do momento pra colar nos seus stories e reels.", isMostValuable: false },
    { text: "Hashtags e Frases Testadas: Copie e cole as legendas que o algoritmo AMA.", isMostValuable: false },
    { text: "Lista Secreta de Páginas de Repost: As páginas que realmente repostam e te dão palco.", isMostValuable: false },
    { text: "Templates Extras para Reels e Shorts: Formatos exclusivos que ninguém mais tem.", isMostValuable: false },
    { text: "Pack de Músicas Bônus Anti-Block: Funks e trapfunk liberados pra monetizar sem medo.", isMostValuable: false },
    { text: "Tutorial Completo em Vídeo: Do zero ao viral, mastigado pra você.", isMostValuable: false },
    { text: "Comunidade Exclusiva no Telegram: Network, dicas e desafios que valem prêmios.", isMostValuable: false },
    { text: "Acesso Vitalício com Atualizações Mensais: Seu pack nunca fica velho, sempre com novidade.", isMostValuable: true },
];

export default function Bonuses() {
  return (
    <section className="py-20 px-4 bg-gray-900/50 section-transition-bottom">
      <div className="max-w-4xl mx-auto">
        <div className="bg-purple-600 text-white text-center py-4 rounded-t-2xl font-black text-3xl font-headline shadow-[0_0_20px_rgba(168,85,247,0.7)] uppercase tracking-widest">
          Bônus Exclusivos (hoje)
        </div>
        <div className="bg-gradient-to-br from-purple-900/90 via-purple-800/80 to-black/90 p-8 md:p-12 rounded-b-2xl border-2 border-purple-500 backdrop-blur-md">
          <div className="grid md:grid-cols-2 gap-8">
            {bonuses.map((bonus, index) => (
                <div key={index} className="flex items-start gap-4 relative">
                    <div className="flex-shrink-0 bg-black/50 rounded-full p-2 border border-purple-400 mt-1">
                        <Gift className="w-6 h-6 text-purple-300" />
                    </div>
                    <div>
                        <p className="text-lg text-gray-200 leading-relaxed"><span className="font-bold text-white">BÔNUS #{index + 1}:</span> {bonus.text}</p>
                    </div>
                    {bonus.isMostValuable && (
                      <div className="absolute -top-3 -right-3 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg transform rotate-12">
                        <Sparkles className="w-4 h-4" />
                        MAIS VALIOSO
                      </div>
                    )}
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
