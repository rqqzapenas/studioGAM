import { Button } from "../ui/button";

export default function Promise() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 font-headline">
          Com o <span className="text-yellow-400">Pack Viral PRO</span>, você só precisa <span className="text-red-500">colar e postar.</span>
        </h2>
        <p className="text-2xl text-gray-300 mb-4">
          Edição de impacto pronta em menos de 3 minutos.
        </p>
        <p className="text-lg text-yellow-400 font-bold mb-8">
          Já testado e aprovado em mais de 2.500 vídeos virais.
        </p>
        <Button size="lg" variant="outline" className="border-yellow-400 text-yellow-400 font-black text-xl hover:bg-yellow-400 hover:text-black transform transition h-auto py-4 px-10 font-headline">
          Descubra o que vem no pack
        </Button>
      </div>
    </section>
  );
}
