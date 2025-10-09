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
    <section className="py-16 px-4 bg-black/50 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline">
          <span className="text-purple-400">O QUE VEM NO PACK</span> <span className="text-gray-100">(PRONTO PRA USAR)</span>
        </h2>
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-4 bg-purple-900/30 p-4 rounded-lg border border-purple-800">
              <CheckCircle className="w-6 h-6 text-blue-400 flex-shrink-0" />
              <p className="text-xl font-bold text-white">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
