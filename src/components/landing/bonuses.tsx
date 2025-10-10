import { Gift, Sparkles } from "lucide-react";
import Image from "next/image";

const bonuses = [
    { 
        title: "CapCut PRO Vitalício",
        description: "Nunca mais paga mensalidade. Só isso já vale o dobro.",
        value: "Incalculável",
        image: "https://i.postimg.cc/8CQPwJTw/imgi-6-capcut-icon.webp",
        imageHint: "capcut logo",
        isMostValuable: true 
    },
    { 
        title: "Lista de Páginas de Grau pra Repost",
        description: "Alcance imediato com quem já posta conteúdo de quebrada.",
        value: "Vale R$47,00",
        image: "https://i.postimg.cc/V66d9b0q/image.png",
        imageHint: "instagram logo"
    },
    { 
        title: "Frases & Hashtags de Impacto",
        description: "Textos prontos pra bater no algoritmo e ganhar alcance de graça.",
        value: "Vale R$27,00",
        image: "https://i.postimg.cc/tCTJc0H1/image.png",
        imageHint: "text effects icon"
    },
    { 
        title: "50 Figurinhas Exclusivas de Grau",
        description: "Pra explodir os stories e colar com identidade visual de quebrada.",
        value: "Bônus Exclusivo",
        image: "https://i.postimg.cc/8khd7r1R/figurinhas-1024x928.png",
        imageHint: "stickers collection"
    },
    { 
        title: "Sorteio de Capacete Norisk",
        description: "Todo mês, um comprador do pack leva um Norisk zerado na faixa.",
        value: "Vale R$700,00",
        image: "https://i.postimg.cc/13j2y76T/image.png",
        imageHint: "helmet icon"
    },
];

const BonusCard = ({ bonus }: { bonus: typeof bonuses[0] }) => (
    <div className="relative bg-gradient-to-br from-purple-900/50 via-purple-800/40 to-black/50 p-6 rounded-2xl border-2 border-purple-700/80 backdrop-blur-md transition-all hover:border-purple-500 hover:scale-[1.03] hover:shadow-purple-500/30">
        <div className="absolute -top-3 -right-3">
            <Gift className="w-8 h-8 text-purple-400 -rotate-12" />
        </div>
        <div className="flex items-center gap-5">
            <div className="flex-shrink-0 bg-black/50 rounded-lg p-2 border border-purple-600">
                <Image 
                    src={bonus.image}
                    alt={bonus.title}
                    width={56}
                    height={56}
                    className="w-14 h-14 object-contain"
                    data-ai-hint={bonus.imageHint}
                />
            </div>
            <div>
                <h3 className="font-bold text-white text-lg uppercase">{bonus.title}</h3>
                <p className="text-sm text-gray-300 mt-1">{bonus.description}</p>
            </div>
        </div>
        <div className="mt-4 text-right">
            {bonus.value === "Incalculável" || bonus.value === "Bônus Exclusivo" ? (
                 <span className={`font-semibold text-sm ${bonus.isMostValuable ? 'text-yellow-400' : 'text-purple-300'}`}>
                    {bonus.value}
                 </span>
            ) : (
                <span className="font-semibold text-sm">
                    <span className="text-red-500 line-through mr-2">{bonus.value}</span>
                    <span className="text-green-400 font-bold">GRÁTIS</span>
                </span>
            )}
        </div>
         {bonus.isMostValuable && (
            <div className="absolute top-2 left-2 bg-yellow-400 text-black px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg transform -rotate-12">
                <Sparkles className="w-3 h-3" />
                MAIS VALIOSO
            </div>
        )}
    </div>
);

export default function Bonuses() {
  return (
    <section className="py-20 px-4 bg-gray-900/50 section-transition-bottom">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-center font-headline uppercase tracking-wider">
                <span className="text-white">Bônus Exclusivos</span> <span className="text-purple-400">(Hoje)</span>
            </h2>
            <p className="text-lg text-purple-300 mt-2">Ao garantir seu acesso hoje, você leva tudo isso de graça.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
            {bonuses.map((bonus, index) => (
                <BonusCard key={index} bonus={bonus} />
            ))}
        </div>
      </div>
    </section>
  );
}
