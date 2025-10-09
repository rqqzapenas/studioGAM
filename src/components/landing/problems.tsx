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
    <section className="py-20 px-4 bg-gray-100 text-gray-800">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-10 font-headline uppercase tracking-wider">
          Você já passou por isso?
        </h2>
        <div className="space-y-4 text-left my-8">
          {problemsList.map((problem, index) => (
            <div key={index} className="flex items-center gap-4 bg-white p-5 rounded-lg shadow-md border-l-4 border-purple-500">
              <XCircle className="w-7 h-7 text-purple-500 flex-shrink-0" />
              <p className="text-lg font-semibold text-gray-700">{problem}</p>
            </div>
          ))}
        </div>
        <p className="text-xl text-purple-700 font-bold leading-relaxed">
          Se você se identificou, o que vem a seguir foi feito pra você.
        </p>
      </div>
    </section>
  );
}
