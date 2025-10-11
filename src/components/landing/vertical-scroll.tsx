import Image from "next/image";
import { Tv, Trophy, Package } from 'lucide-react';

export default function VerticalScroll() {
  const items = [
    { text: "Depoimentos Reais", icon: Tv },
    { text: "Quem já ganhou o capacete", icon: Trophy },
    { text: "VEJA O PACK POR DENTRO >", icon: Package },
  ];

  // Duplicate the items for a seamless loop
  const scrollItems = [...items, ...items];

  return (
    <div className="scroll-loop">
      <ul className="scroll-content">
        {scrollItems.map((item, index) => (
          <li key={index}>
            <item.icon className="w-5 h-5 mr-3 text-purple-400" />
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
