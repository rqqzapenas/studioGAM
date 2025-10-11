import Image from "next/image";
import { ThumbsDown, Clock, EyeOff } from 'lucide-react';

export default function VerticalScroll() {
  const items = [
    { text: "Postar vídeo e flopar...", icon: ThumbsDown },
    { text: "Perder horas editando...", icon: Clock },
    { text: "E o resultado ser ignorado...", icon: EyeOff },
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
