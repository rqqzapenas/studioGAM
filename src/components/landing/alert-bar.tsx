import { AlertTriangle } from "lucide-react";

export default function AlertBar() {
  return (
    <div className="bg-gradient-to-r from-purple-600 via-purple-800 to-black py-2.5 text-center font-bold text-sm animate-pulse sticky top-0 z-50 flex items-center justify-center gap-2">
      <AlertTriangle className="w-5 h-5 text-yellow-300" />
      <span className="text-gray-200">Só 47 vagas hoje</span> — Última chance de acesso vitalício com todos os bônus liberados!
    </div>
  );
}
