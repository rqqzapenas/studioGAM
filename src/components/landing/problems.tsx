import { XCircle } from 'lucide-react';

const problemsList = [
  'Postar vídeo de grau foda e flopar com 300 views',
  'Ficar horas editando e o resultado continuar amador',
  'Ver vídeo de gente aleatória bombar com metade do esforço',
  'Sentir que tá faltando “algo” no seu vídeo',
  'Achar que o CapCut não entrega tudo que você quer',
];

export default function Problems() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-4 font-headline text-gray-100">
          VOCÊ JÁ PASSOU POR ISSO?
        </h2>
        <div className="space-y-4 text-left my-8">
          {problemsList.map((problem, index) => (
            <div key={index} className="flex items-center gap-3 bg-purple-900/30 p-4 rounded-lg border-l-4 border-purple-600 backdrop-blur-sm">
              <XCircle className="w-6 h-6 text-purple-400 flex-shrink-0" />
              <p className="text-lg text-gray-300">{problem}</p>
            </div>
          ))}
        </div>
        <p className="text-xl text-blue-300 font-bold">
          Se você já sentiu isso, então o que vem a seguir foi feito pra você.
        </p>
      </div>
    </section>
  );
}
