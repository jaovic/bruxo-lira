import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { Botao, Ornamento } from "@/components/ui";
import { whatsappLink } from "@/lib/site";

export default function ChamadaFinal({
	titulo = "A encruzilhada está aberta",
	texto = "Conte o que você está vivendo. Eu olho o seu caso e digo, com clareza, o que pode ser feito.",
	mensagem = "Olá, Bruxo Lira. Quero iniciar um atendimento.",
}: {
	titulo?: string;
	texto?: string;
	mensagem?: string;
}) {
	return (
		<section className="relative isolate overflow-hidden border-t border-linha px-5 py-24 sm:py-28">
			<div
				aria-hidden
				className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgb(142_22_22/0.35),transparent_70%)]"
			/>
			<div className="mx-auto flex max-w-4xl flex-col items-center gap-10 text-center md:flex-row md:text-left">
				<div className="relative h-[210px] w-[118px] shrink-0 sm:h-[260px] sm:w-[146px]">
					<Image
						src="/ze-pilintra.png"
						alt="Zé Pilintra na encruzilhada"
						fill
						sizes="146px"
						className="object-contain"
					/>
				</div>
				<div>
					<h2 className="texto-ouro text-3xl font-semibold sm:text-4xl">
						{titulo}
					</h2>
					<Ornamento className="my-6 md:justify-start" />
					<p className="text-xl text-osso/85">{texto}</p>
					<Botao href={whatsappLink(mensagem)} externo className="mt-8">
						<FaWhatsapp size={18} />
						Falar comigo no WhatsApp
					</Botao>
				</div>
			</div>
		</section>
	);
}
