import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
import { Smartphone, Download, Wrench, CreditCard, ShieldCheck, PackageCheck, RefreshCw, Trophy } from "lucide-react";
  
  const faqs = [
      {
        question: "Funciona no CapCut grátis?",
        answer: "Sim! O pack é 100% compatível com a versão gratuita do CapCut para celular e computador. Não precisa de assinatura PRO.",
        icon: Smartphone,
      },
      {
        question: "Quando recebo o material?",
        answer: "O acesso é imediato! Assim que o pagamento for confirmado, você receberá um e-mail com o link para baixar todo o material e começar a usar.",
        icon: Download,
      },
      {
        question: "Preciso saber editar?",
        answer: "Não! O pack foi feito para ser simples. Acompanha tutoriais em vídeo que mostram o passo a passo de como aplicar tudo, mesmo que você seja iniciante.",
        icon: Wrench,
      },
       {
        question: "Vou receber atualizações?",
        answer: "Sim! Todos que adquirem o pack têm direito a receber gratuitamente todas as atualizações futuras. Sempre que novos templates, áudios e efeitos virais surgirem, nós adicionaremos ao pack e você será notificado.",
        icon: RefreshCw,
      },
       {
        question: "Como funciona o sorteio?",
        answer: "Ao garantir seu acesso ao Plano Completo, seu nome é automaticamente adicionado à lista de participantes. O sorteio é realizado ao vivo quando as vagas da promoção se esgotam. O ganhador é notificado por e-mail e recebe o capacete em casa sem custo algum.",
        icon: Trophy,
      },
      {
        question: "Posso parcelar?",
        answer: "O valor de R$27,90 é para pagamento único (à vista) no PIX ou crédito. Você também pode parcelar no cartão, mas haverá um pequeno acréscimo de juros da operadora.",
        icon: CreditCard,
      },
      {
        question: "Tem garantia mesmo?",
        answer: "Sim! Você tem uma garantia incondicional de 30 dias. Se por qualquer motivo não gostar do pack, é só pedir o reembolso e devolvemos 100% do seu dinheiro, sem burocracia.",
        icon: ShieldCheck,
      },
      {
        question: "O que vem no pack?",
        answer: "O pack inclui templates prontos, áudios virais, figurinhas, frases, lista de hashtags, contatos para repost e tutoriais completos para você viralizar seus vídeos de grau.",
        icon: PackageCheck,
      }
    ];
  
  export default function Faq() {
    return (
      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12 text-gray-900 font-headline uppercase tracking-wider">
            Perguntas <span className="text-purple-600">Frequentes</span>
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="bg-white border border-gray-200 rounded-lg shadow-sm transition-all hover:shadow-md">
                      <AccordionTrigger className="text-lg text-left font-bold text-gray-800 hover:no-underline px-4 sm:px-6 py-4 flex items-center gap-4">
                          <faq.icon className="w-6 h-6 text-purple-600 flex-shrink-0"/>
                          <span className="flex-1">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600 text-base leading-relaxed px-4 sm:px-6">
                          {faq.answer}
                      </AccordionContent>
                  </AccordionItem>
              ))}
          </Accordion>
        </div>
      </section>
    );
  }
  
