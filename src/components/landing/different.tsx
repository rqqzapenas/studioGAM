import { Check } from "lucide-react";

const points = [
    "Templates com glitch, zoom e cortes secos que prendem o olho",
    "Músicas testadas pra não derrubar vídeo",
    "Figurinhas e frases que forçam o like",
    "Scripts + hashtags que quebram o algoritmo",
    "Lista de páginas certas pra marcar e ganhar repost",
    "Tudo criado por quem vive o grau, não por quem assiste de fora",
];

export default function Different() {
  return (
    <section className="py-16 px-4 bg-black">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline">
                <span className="text-yellow-400">POR QUE ESSE PACK</span> <span className="text-red-500">É DIFERENTE?</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
                {points.map((point, index) => (
                    <div key={index} className="flex items-start gap-3">
                        <Check className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
                        <p className="text-lg text-gray-200">{point}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}
