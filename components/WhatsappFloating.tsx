import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/site";

export default function WhatsappFloating() {
	return (
		<a
			href={whatsappLink("Olá, Bruxo Lira. Quero iniciar um atendimento.")}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="Falar no WhatsApp"
			className="group fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-noite shadow-[0_0_30px_-4px_rgb(37_211_102/0.7)] transition hover:scale-110 sm:size-16"
		>
			<span
				aria-hidden
				className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20"
			/>
			<FaWhatsapp className="relative size-7 sm:size-8" />
		</a>
	);
}
