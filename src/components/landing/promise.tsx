import { Button } from "../ui/button";

export default function Promise() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 font-headline leading-snug">
          Com o <span className="text-purple-400">Pack Viral PRO</span>, você só precisa <span className="text-purple-400">colar e postar.</span>
        </h2>
        <p className="text-2xl text-gray-300 mb-4 leading-relaxed">
          Edição de impacto pronta em menos de 3 minutos.
        </p>
        <p className="text-lg text-purple-300 font-bold mb-8">
          Já testado e aprovado em mais de 2.500 vídeos virais.
        </p>
        <Button size="lg" variant="outline" className="border-purple-400 text-purple-300 font-black text-xl hover:bg-purple-500 hover:text-black transform transition h-auto py-4 px-10 font-headline hover:bg-opacity-80">
          Descubra o que vem no pack
        </Button>
      </div>
    </section>
  );
}
