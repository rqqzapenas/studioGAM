import { Button } from "../ui/button";

export default function Hero() {
  return (
    <section className="relative px-4 py-16 bg-gradient-to-b from-black via-red-950 to-black">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight font-headline">
          Transforme seus vídeos dando grau em{' '}
          <span className="text-yellow-400">vídeos virais</span> que pegam mais de{' '}
          <span className="text-red-500">12K views</span> em menos de 24h!
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">
          Templates prontos, áudios sincronizados, frases, figurinhas e até lista de páginas pra te repostar.
        </p>
        <Button size="lg" className="bg-gradient-to-r from-yellow-400 to-red-500 text-black font-black text-xl hover:scale-105 transform transition h-auto py-4 px-10 font-headline">
          VER COMO FUNCIONA
        </Button>
      </div>
    </section>
  );
}
