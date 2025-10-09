import { XCircle, Video, TrendingDown, Hourglass, Lightbulb, Clapperboard } from 'lucide-react';

const problemsList = [
  { icon: TrendingDown, text: 'Postar vídeo de grau foda e flopar com 300 views' },
  { icon: Hourglass, text: 'Ficar horas editando e o resultado continuar amador' },
  { icon: Video, text: 'Ver vídeo de gente aleatória bombar com metade do esforço' },
  { icon: Lightbulb, text: 'Sentir que tá faltando “algo” no seu vídeo' },
  { icon: Clapperboard, text: 'Achar que o CapCut não entrega tudo que você quer' },
];

export default function Problems() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-gray-200 text-gray-800">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-10 font-headline uppercase tracking-wider text-gray-900">
          Você tá cansado disso aqui?
        </h2>
        <div className="space-y-4 text-left my-8">
          {problemsList.map((problem, index) => (
            <div key={index} className="flex items-center gap-4 bg-white p-5 rounded-lg shadow-lg border-l-4 border-purple-500 transition-all hover:shadow-xl hover:border-purple-600 hover:scale-105">
              <problem.icon className="w-8 h-8 text-purple-600 flex-shrink-0" />
              <p className="text-lg font-semibold text-gray-700">{problem.text}</p>
            </div>
          ))}
        </div>
        <div className="text-center font-bold text-xl text-purple-600 py-6">
          Se você se identificou, aqui está a solução definitiva:
        </div>
      </div>
    </section>
  );
}
