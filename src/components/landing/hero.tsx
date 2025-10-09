import { Button } from "../ui/button";

export default function Hero() {
  return (
    <section className="relative px-4 py-20 text-center">
      <div className="absolute inset-0 bg-grid-purple-900/20 bg-grid-18 [mask-image:linear-gradient(to_bottom,white_0%,transparent_100%)] -z-10"></div>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight font-headline text-gray-100">
          Transforme seus vídeos dando grau em{' '}
          <span className="text-white">vídeos virais</span> que pegam mais de{' '}
          <span className="text-purple-400">12K views</span> em menos de 24h!
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">
          Templates prontos, áudios sincronizados, frases, figurinhas e até lista de páginas pra te repostar.
        </p>
        <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-black text-xl hover:scale-105 transform transition h-auto py-4 px-10 font-headline shadow-[0_0_15px_rgba(79,70,229,0.8)]">
          VER COMO FUNCIONA
        </Button>
      </div>
    </section>
  );
}
