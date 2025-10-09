import { CheckCircle } from "lucide-react";

const bonuses = [
    {
      title: "PACK COM 50 FIGURINHAS DO GRAU",
      description: "Figurinhas exclusivas pra viralizar o Instagram e bombar nos stories",
    },
    {
      title: "LISTA DE PÁGINAS DE GRAU",
      description: "Páginas que aceitam repost e vão te dar visibilidade instantânea",
    },
    {
      title: "HASHTAGS E FRASES PRONTAS",
      description: "Copy pronto pra usar nas descrições e bombar o algoritmo",
    },
  ];

export default function Bonuses() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-red-900 to-black">
      <div className="max-w-4xl mx-auto">
        <div className="bg-yellow-400 text-black text-center py-3 rounded-t-2xl font-black text-2xl font-headline">
          BÔNUS EXCLUSIVOS
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-red-600 p-8 rounded-b-2xl border-4 border-yellow-400">
          <div className="space-y-6">
            {bonuses.map((bonus, index) => (
                <div key={index} className="flex items-start gap-4 bg-black bg-opacity-50 p-4 rounded-lg">
                    <CheckCircle className="w-8 h-8 text-yellow-300 flex-shrink-0" />
                    <div>
                        <h3 className="text-xl font-black text-white mb-2 font-headline">{bonus.title}</h3>
                        <p className="text-gray-200">{bonus.description}</p>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
