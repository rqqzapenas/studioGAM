import { CheckCircle } from 'lucide-react';

const items = [
    { name: "+200 Templates Profissionais", desc: "Para edições rápidas e de impacto." },
    { name: "+120 Áudios Sincronizados", desc: "Músicas e efeitos sonoros que estão em alta." },
    { name: "Molduras, Thumbs e Efeitos Especiais", desc: "Para deixar seus vídeos com cara de cinema." },
    { name: "Figurinhas Exclusivas", desc: "Memes e reações para engajar sua audiência." },
    { name: "Hashtags Testadas", desc: "Para alcançar o público certo e viralizar." },
    { name: "Lista de Páginas que Repostam", desc: "Aumente sua visibilidade com reposts." },
    { name: "PDF 'Guia de Viralização'", desc: "O passo a passo para o sucesso." },
    { name: "Tutoriais em Vídeo", desc: "Aprenda a usar o pack do zero." },
    { name: "Checklist de Postagens Virais", desc: "Nunca mais esqueça um detalhe importante." },
];

export default function WhatYouGet() {
  return (
    <section className="py-20 px-4 bg-white section-transition-bottom">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline uppercase tracking-widest text-gray-900">
            <span className="text-gray-900">O que vem no pack</span> <span className="text-purple-600">(Pronto pra usar)</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, index) => (
                <div key={index} className="flex items-start gap-4 bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-purple-300 transition-all">
                  <CheckCircle className="w-7 h-7 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                      <p className="text-lg font-bold text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
            ))}
            </div>
        </div>
    </section>
  );
}