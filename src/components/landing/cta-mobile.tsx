import { Button } from "../ui/button";
import Link from "next/link";

export default function CtaMobile() {
    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md p-2 z-40 border-t-2 border-purple-500 shadow-[0_-5px_15px_rgba(168,85,247,0.5)]">
            <Button asChild className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white font-black text-lg hover:scale-105 transform transition h-auto py-3 animate-pulse shadow-[0_0_15px_rgba(168,85,247,0.8)]">
                <Link href="#final-offer">
                    QUERO LIBERAR MEU PACK AGORA
                </Link>
            </Button>
        </div>
    );
}
