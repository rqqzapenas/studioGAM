import { TrendingDown, Hourglass, Video, Lightbulb, Clapperboard } from 'lucide-react';
import Image from 'next/image';

const problemsList = [
  { icon: TrendingDown, text: 'Postar vídeo de grau foda e flopar com 300 views' },
  { icon: Hourglass, text: 'Ficar horas editando e o resultado continuar amador' },
  { icon: Video, text: 'Ver vídeo de gente aleatória bombar com metade do esforço' },
  { icon: Lightbulb, text: 'Sentir que tá faltando “algo” no seu vídeo' },
  { icon: Clapperboard, text: 'Achar que o CapCut não entrega tudo que você quer' },
];

export default function Problems() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-900/10 to-gray-950/50 section-transition-bottom">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-10 font-headline uppercase tracking-wider text-gray-100">
          Você tá <span className="text-purple-400">cansado</span> disso aqui?
        </h2>

        <div className="w-full max-w-[800px] mx-auto my-10 shadow-[0_0_30px_rgba(168,85,247,0.5)] rounded-lg overflow-hidden border-2 border-purple-700">
            <Image
                src="https://i.postimg.cc/DwGMQmjF/image.png"
                alt="Exemplo de vídeo com poucas visualizações"
                width={800}
                height={450}
                className="w-full h-auto"
                data-ai-hint="low views video screenshot"
            />
        </div>

        <div className="space-y-4 text-left my-8">
          {problemsList.map((problem, index) => (
            <div key={index} className="flex items-center gap-4 bg-black/30 backdrop-blur-sm p-5 rounded-lg shadow-lg border-l-4 border-purple-500 transition-all hover:shadow-2xl hover:border-purple-400 hover:scale-[1.03] hover:bg-black/50">
              <problem.icon className="w-8 h-8 text-purple-400 flex-shrink-0" />
              <p className="text-lg font-semibold text-gray-300">{problem.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
