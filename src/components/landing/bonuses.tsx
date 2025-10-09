import { Gift } from "lucide-react";

const bonuses = [
    "100 Figurinhas Virais de Grau: Os memes do momento pra colar nos seus stories e reels.",
    "Hashtags e Frases Testadas: Copie e cole as legendas que o algoritmo AMA.",
    "Lista Secreta de Páginas de Repost: As páginas que realmente repostam e te dão palco.",
    "Templates Extras para Reels e Shorts: Formatos exclusivos que ninguém mais tem.",
    "Pack de Músicas Bônus Anti-Block: Funks e trapfunk liberados pra monetizar sem medo.",
    "Tutorial Completo em Vídeo: Do zero ao viral, mastigado pra você.",
    "Comunidade Exclusiva no Telegram: Network, dicas e desafios que valem prêmios.",
    "Acesso Vitalício com Atualizações Mensais: Seu pack nunca fica velho, sempre com novidade.",
];

export default function Bonuses() {
  return (
    <section className="py-16 px-4 bg-black/30">
      <div className="max-w-4xl mx-auto">
        <div className="bg-blue-500 text-black text-center py-3 rounded-t-2xl font-black text-2xl font-headline shadow-[0_0_20px_rgba(79,70,229,0.7)]">
          BÔNUS EXCLUSIVOS (DISPONÍVEIS HOJE)
        </div>
        <div className="bg-gradient-to-br from-purple-900 to-blue-900/80 p-8 rounded-b-2xl border-2 border-blue-500">
          <div className="grid md:grid-cols-2 gap-6">
            {bonuses.map((bonus, index) => (
                <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 bg-black/50 rounded-full p-2 border border-blue-400">
                        <Gift className="w-6 h-6 text-blue-300" />
                    </div>
                    <div>
                        <p className="text-lg text-gray-200"><span className="font-bold text-white">BÔNUS #{index + 1}:</span> {bonus}</p>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
