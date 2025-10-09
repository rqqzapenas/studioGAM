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
    <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto p-8 md:p-12 rounded-2xl bg-gradient-to-br from-purple-900/80 via-black/60 to-black/80 border-2 border-purple-700 shadow-2xl backdrop-blur-lg">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline uppercase tracking-widest">
            <span className="text-white">O que vem no pack</span> <span className="text-purple-400">(Pronto pra usar)</span>
            </h2>
            <div className="space-y-4">
            {items.map((item, index) => (
                <div key={index} className="flex items-center gap-4 bg-black/40 p-4 rounded-lg border border-purple-800/50">
                <CheckCircle className="w-7 h-7 text-purple-400 flex-shrink-0" />
                <div>
                    <p className="text-xl font-bold text-white">{item.name}</p>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
                </div>
            ))}
            </div>
        </div>
    </section>
  );
}
