import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  
  const faqs = [
      {
        question: "Funciona no CapCut grátis?",
        answer: "Sim! O pack é 100% compatível com a versão gratuita do CapCut para celular e computador. Não precisa de assinatura PRO.",
      },
      {
        question: "Quando recebo o material?",
        answer: "O acesso é imediato! Assim que o pagamento for confirmado, você receberá um e-mail com o link para baixar todo o material.",
      },
      {
        question: "Preciso saber editar?",
        answer: "Não! O pack foi feito para ser simples. Acompanha tutoriais em vídeo que mostram o passo a passo de como aplicar tudo, mesmo que você seja iniciante.",
      },
      {
        question: "Posso usar no celular?",
        answer: "Com certeza! Todo o pack é otimizado para edição no celular, que é onde a maioria dos vídeos virais são criados.",
      },
      {
        question: "Posso parcelar?",
        answer: "Sim, o pagamento pode ser feito via PIX, boleto ou cartão de crédito, com opção de parcelamento no cartão.",
      },
      {
        question: "Tem garantia mesmo?",
        answer: "Sim! Você tem uma garantia incondicional de 30 dias. Se por qualquer motivo não gostar do pack, é só pedir o reembolso e devolvemos 100% do seu dinheiro.",
      },
    ];
  
  export default function Faq() {
    return (
      <section className="py-16 px-4 bg-black/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-12 text-gray-100 font-headline">
            PERGUNTAS FREQUENTES
          </h2>
          <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="bg-purple-900/30 border-l-4 border-purple-600 rounded-lg mb-4 px-6 backdrop-blur-sm">
                      <AccordionTrigger className="text-xl text-left font-bold text-gray-200 hover:no-underline font-headline">
                          {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-300 text-base">
                          {faq.answer}
                      </AccordionContent>
                  </AccordionItem>
              ))}
          </Accordion>
        </div>
      </section>
    );
  }
  