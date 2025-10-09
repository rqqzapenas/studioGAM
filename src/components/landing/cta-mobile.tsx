import { Button } from "../ui/button";

export default function CtaMobile() {
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm p-4 z-40 border-t-2 border-yellow-400">
            <Button className="w-full bg-gradient-to-r from-yellow-400 to-red-500 text-black font-black text-lg hover:scale-105 transform transition h-auto py-4 animate-pulse">
                QUERO LIBERAR MEU PACK AGORA
            </Button>
        </div>
    );
}
