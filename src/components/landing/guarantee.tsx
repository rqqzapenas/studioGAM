import { ShieldCheck, Calendar, Zap } from "lucide-react";
import Image from "next/image";

export default function Guarantee() {
  return (
    <section className="py-16 px-4 bg-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-4 font-headline text-yellow-400">
          GARANTIA TOTAL DE 30 DIAS
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Se não curtir o material, devolvemos seu dinheiro sem perguntas e sem burocracia. O risco é todo nosso.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="relative w-48 h-48">
                <Image src="https://i.imgur.com/gA325a8.png" alt="Selo de Garantia 30 dias" layout="fill" objectFit="contain" data-ai-hint="guarantee badge" />
            </div>
            <div className="flex flex-col gap-4 text-left">
                <div className="flex items-center gap-3 bg-black p-4 rounded-lg border-l-4 border-yellow-400">
                    <ShieldCheck className="w-8 h-8 text-yellow-400" />
                    <div>
                        <h3 className="text-xl font-bold text-white">Garantia 100% Segura</h3>
                        <p className="text-gray-400">Seu dinheiro de volta se não gostar.</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-black p-4 rounded-lg border-l-4 border-yellow-400">
                    <Zap className="w-8 h-8 text-yellow-400" />
                    <div>
                        <h3 className="text-xl font-bold text-white">Entrega Imediata</h3>
                        <p className="text-gray-400">Acesso liberado via e-mail na hora.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
