import { Gift, Sparkles, Video, Music, BookOpen, Sticker, ArrowDown } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

const bonuses = [
    { 
        icon: Gift,
        title: "Sorteio do Capacete Norisk",
        description: "Participe e concorra a um capacete Norisk zerado.",
        value: "Vale R$700,00",
        video: "/video_03.mp4",
        imageHint: "helmet icon"
    },
    { 
        icon: Video,
        title: "CapCut PRO Vitalício",
        description: "Acesso permanente ao CapCut PRO com todos os recursos.",
        value: "Vale R$497,00",
        image: "https://i.postimg.cc/8CQPwJTw/imgi-6-capcut-icon.webp",
        imageHint: "capcut logo",
        isMostValuable: true 
    },
    { 
        icon: Music,
        title: "Pack com +120 Áudios Virais",
        description: "Mais de 120 músicas e sons em alta pra usar sem medo.",
        value: "Vale R$297,00",
        image: "https://i.postimg.cc/V66d9b0q/image.png",
        imageHint: "audio waves icon"
    },
    { 
        icon: BookOpen,
        title: "Manual da Moto até o Final do Ano",
        description: "Um guia prático para te ajudar a conquistar sua moto.",
        value: "Vale R$197,00",
        image: "https://i.postimg.cc/tCTJc0H1/image.png",
        imageHint: "motorcycle manual icon"
    },
    { 
        icon: Sticker,
        title: "Pack Extra com +300 Figurinhas Virais de Grau",
        description: "Deixe seus vídeos mais criativos e únicos com figurinhas exclusivas.",
        value: "Vale R$197,00",
        image: "https://i.postimg.cc/8khd7r1R/figurinhas-1024x928.png",
        imageHint: "stickers collection"
    },
];

const BonusCard = ({ bonus }: { bonus: typeof bonuses[0] }) => (
    <div className="relative bg-gradient-to-br from-purple-900/50 via-purple-800/40 to-black/50 p-6 rounded-2xl border-2 border-purple-700/80 backdrop-blur-md transition-all hover:border-purple-500 hover:scale-[1.03] hover:shadow-purple-500/30">
        {bonus.isMostValuable && (
            <div className="absolute top-2 left-2 bg-yellow-400 text-black px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg transform -rotate-12">
                <Sparkles className="w-3 h-3" />
                MAIS VALIOSO
            </div>
        )}
        <div className="absolute -top-3 -right-3">
            <bonus.icon className="w-8 h-8 text-purple-400 -rotate-12" />
        </div>
        <div className="flex items-center gap-5">
            <div className="flex-shrink-0 bg-black/50 rounded-lg p-2 border border-purple-600">
                {bonus.video ? (
                    <video
                        src={bonus.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-14 h-14 object-cover"
                        data-ai-hint={bonus.imageHint}
                    />
                ) : (
                    <Image 
                        src={bonus.image}
                        alt={bonus.title}
                        width={56}
                        height={56}
                        className="w-14 h-14 object-contain"
                        data-ai-hint={bonus.imageHint}
                    />
                )}
            </div>
            <div>
                <h3 className="font-bold text-white text-lg uppercase">{bonus.title}</h3>
                <p className="text-sm text-gray-300 mt-1">{bonus.description}</p>
            </div>
        </div>
        <div className="mt-4 text-right">
            <span className="font-semibold text-sm">
                <span className="text-red-500 line-through mr-2">{bonus.value}</span>
                <span className="text-green-400 font-bold">GRÁTIS</span>
            </span>
        </div>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bonuses.map((bonus, index) => (
                <BonusCard key={index} bonus={bonus} />
            ))}
        </div>
        <div className="text-center mt-12">
            <p className="text-white text-xl font-bold mb-4">Acesso a tudo isso por um <span className="text-purple-400">preço único</span>.</p>
            <Button size="lg" asChild className="bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-xl hover:scale-105 transform transition h-auto py-4 px-10 font-headline animated-glow">
                <Link href="#giveaway">
                    QUERO MEU COMBO COMPLETO
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
