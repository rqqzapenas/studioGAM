const faqs = [
    {
      question: "Funciona no CapCut Free?",
      answer: "SIM! Não precisa de versão PRO, funciona 100% na versão grátis.",
    },
    {
      question: "Como recebo o pack?",
      answer: "Acesso IMEDIATO por link de download após confirmação do pagamento.",
    },
    {
      question: "Preciso saber editar?",
      answer: "NÃO! Vem tutorial completo ensinando tudo do zero.",
    },
    {
      question: "Funciona pra Instagram e TikTok?",
      answer: "SIM! Formato otimizado pra Reels, TikTok e Shorts.",
    },
  ];

export default function Faq() {
  return (
    <section className="py-16 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-12 text-yellow-400 font-headline">
          DÚVIDAS FREQUENTES
        </h2>
        <div className="space-y-4">
            {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-900 border-l-4 border-red-600 p-6 rounded-lg">
                    <h3 className="text-xl font-bold text-yellow-300 mb-2 font-headline">{faq.question}</h3>
                    <p className="text-gray-300">{faq.answer}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
