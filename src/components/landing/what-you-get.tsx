import { CheckCircle, Rocket, Clapperboard, Star, Crown, Users, Music, Film, Smile, List, FileText, MonitorPlay, ListChecks } from 'lucide-react';

const items = [
    { icon: Clapperboard, name: "Criar vídeos de grau com qualidade profissional", desc: "+200 Templates prontos para celular." },
    { icon: Star, name: "Postar com estética de influenciador", desc: "Molduras e efeitos para um visual de cinema." },
    { icon: Crown, name: "Conseguir repost em páginas grandes", desc: "Lista de páginas secretas que realmente repostam." },
    { icon: Rocket, name: "Viralizar mais rápido", desc: "Hashtags e scripts que o algoritmo ama." },
    { icon: Users, name: "Ser reconhecido na quebrada", desc: "Com vídeos que se destacam da multidão." },
    { icon: Music, name: "+120 Áudios Sincronizados", desc: "Músicas e efeitos sonoros em alta e sem block." },
    { icon: Smile, name: "Figurinhas Exclusivas", desc: "Memes e reações para engajar sua audiência." },
    { icon: FileText, name: "PDF 'Guia de Viralização'", desc: "O passo a passo completo para o sucesso." },
    { icon: MonitorPlay, name: "Tutoriais em Vídeo", desc: "Aprenda a usar tudo, do zero ao avançado." },
];

export default function WhatYouGet() {
  return (
    <section className="py-20 px-4 bg-white section-transition-bottom">
        <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-center mb-12 font-headline uppercase tracking-widest text-gray-900">
                <span className="text-gray-900">O que você leva</span> <span className="text-purple-600">(Na prática)</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
            {items.map((item, index) => (
                <div key={index} className="flex items-start gap-4 bg-gray-50 p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all hover:scale-105">
                  <item.icon className="w-9 h-9 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                      <p className="text-lg font-bold text-gray-800 leading-tight">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
            ))}
            </div>
        </div>
    </section>
  );
}
