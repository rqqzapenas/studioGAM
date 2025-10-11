export default function VerticalScroll() {
  const items = [
    "Depoimentos Reais",
    "Quem já ganhou o capacete",
    "VEJA O PACK POR DENTRO >",
  ];

  // Duplicate the items for a seamless loop
  const scrollItems = [...items, ...items];

  return (
    <div className="scroll-loop">
      <ul className="scroll-content">
        {scrollItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
