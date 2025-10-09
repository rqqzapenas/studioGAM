import { ArrowDown } from "lucide-react";

export default function Promise() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-center text-3xl md:text-4xl font-black text-white leading-tight">
          Com o Pack Viral 244, você só entra no app<br />e já posta pronto.
        </h2>
        <p className="text-center text-white/70 text-lg mt-2">
          Edição feita em menos de 3 minutos, mesmo se nunca editou na vida.
        </p>
        <p className="text-center text-sm text-purple-400 mt-3 font-semibold">
          Já são +2.500 vídeos virais criados com o Pack 244.
        </p>
        <div className="text-center text-purple-400 text-xl font-bold mt-10 mb-4 animate-bounce flex flex-col items-center">
          <span>👇 E o motivo de tudo isso funcionar tão fácil tá logo aqui 👇</span>
          <ArrowDown className="w-6 h-6 mt-2"/>
        </div>
      </div>
    </section>
  );
}
