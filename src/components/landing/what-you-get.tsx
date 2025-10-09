import { CheckCircle } from 'lucide-react';

const items = [
    { name: "+200 Templates Profissionais", "desc": "Para edições rápidas e de impacto." },
    { name: "+120 Áudios Sincronizados", "desc": "Músicas e efeitos sonoros que estão em alta." },
    { name: "Molduras, Thumbs e Efeitos Especiais", "desc": "Para deixar seus vídeos com cara de cinema." },
    { name: "Figurinhas Exclusivas", "desc": "Memes e reações para engajar sua audiência." },
    { name: "Hashtags Testadas", "desc": "Para alcançar o público certo e viralizar." },
    { name: "Lista de Páginas que Repostam", "desc": "Aumente sua visibilidade com reposts." },
    { name: "PDF 'Guia de Viralização'", "desc": "O passo a passo para o sucesso." },
    { name: "Tutoriais em Vídeo", "desc": "Aprenda a usar o pack do zero." },
    { name: "Checklist de Postagens Virais", "desc": "Nunca mais esqueça um detalhe importante." },
];

export default function WhatYouGet() {
  return (
    <section className="py-16 px-4 bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline">
          <span className="text-red-500">O QUE VEM NO PACK</span> <span className="text-yellow-400">(PRONTO PRA USAR)</span>
        </h2>
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-3 bg-black p-4 rounded-lg">
              <CheckCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
              <p className="text-xl font-bold text-white">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
