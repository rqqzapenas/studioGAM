import { Button } from "../ui/button";

export default function Hero() {
  return (
    <section className="relative px-4 py-24 md:py-32 text-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-purple-900/20 bg-grid-18 [mask-image:radial-gradient(ellipse_at_center,white_20%,transparent_70%)] opacity-50 -z-10"></div>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight font-headline text-gray-100">
          Transforme seus vídeos de Grau em{' '}
          <span className="text-white relative inline-block">
            Virais
            <span className="absolute -bottom-2 left-0 w-full h-1.5 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"></span>
          </span>{' '}
          de{' '}
          <span className="text-purple-400">12K+ views</span> em 24h
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
          Templates prontos, áudios sincronizados, frases, figurinhas e até lista de páginas pra te repostar.
        </p>
        <Button size="lg" className="bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-xl hover:scale-105 transform transition h-auto py-4 px-10 font-headline animated-glow">
          VER COMO FUNCIONA
        </Button>
      </div>
    </section>
  );
}
