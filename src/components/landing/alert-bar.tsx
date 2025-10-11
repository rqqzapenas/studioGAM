import { AlertTriangle } from "lucide-react";

export default function AlertBar() {
  return (
    <div className="bg-gradient-to-r from-purple-600 via-purple-800 to-black py-2.5 text-center font-bold text-sm animate-pulse sticky top-0 z-50 flex items-center justify-center gap-2 px-4">
      <AlertTriangle className="w-5 h-5 text-yellow-300 flex-shrink-0" />
      <span className="text-gray-200 text-center">
        Foi revelado: o segredo dos vídeos de grau que batem +24K de views em menos de 24 horas.
      </span>
    </div>
  );
}
