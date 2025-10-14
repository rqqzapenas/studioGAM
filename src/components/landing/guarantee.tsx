import { ShieldCheck, Calendar, Zap } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

export default function Guarantee() {
  return (
    <section className="py-16 px-4 bg-black/50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-4 font-headline text-gray-100">
          GARANTIA TOTAL DE <span className="text-purple-400">30 DIAS</span>
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Se não curtir o material, devolvemos seu dinheiro sem perguntas e sem burocracia. O risco é todo nosso.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="relative w-48 h-48">
                <Image src="https://i.postimg.cc/hvv3C8hq/garantia.webp" alt="Selo de Garantia 30 dias" layout="fill" objectFit="contain" data-ai-hint="guarantee badge" className="filter drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
            </div>
            <div className="flex flex-col gap-4 text-left">
                <div className="flex items-center gap-3 bg-purple-900/30 p-4 rounded-lg border-l-4 border-purple-400 backdrop-blur-sm">
                    <ShieldCheck className="w-8 h-8 text-purple-400" />
                    <div>
                        <h3 className="text-xl font-bold text-white">Garantia 100% Segura</h3>
                        <p className="text-gray-400">Seu dinheiro de volta se não gostar.</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-purple-900/30 p-4 rounded-lg border-l-4 border-purple-400 backdrop-blur-sm">
                    <Zap className="w-8 h-8 text-purple-400" />
                    <div>
                        <h3 className="text-xl font-bold text-white">Entrega Imediata</h3>
                        <p className="text-gray-400">Acesso liberado via e-mail na hora.</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="mt-12">
            <Button size="lg" asChild className="w-full md:w-auto bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-lg hover:scale-105 transform transition h-auto py-4 px-8 animated-glow">
              <Link href="#final-offer">
                QUERO ACESSO IMEDIATO COM GARANTIA
              </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
