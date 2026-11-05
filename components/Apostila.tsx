import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { Botao, Titulo } from "@/components/ui";
import { whatsappLink } from "@/lib/site";

export const APOSTILA_ITENS = [
	"Fundamentos espirituais explicados com clareza",
	"O uso espiritual de ervas, plantas, flores, raízes, cascas e grãos",
	"Princípios energéticos e proteção",
	"Orientações práticas e responsáveis",
	"Material digital enviado após confirmação",
];

export const APOSTILA_LINK = whatsappLink(
	"Olá, quero adquirir a apostila Arte de Fazer Magia. Pode me passar as informações?",
);

/** Bloco da apostila, usado na home e na página da apostila. */
export default function Apostila({
	comTitulo = true,
	verMais = false,
}: {
	comTitulo?: boolean;
	verMais?: boolean;
}) {
	return (
		<div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">
			<div className="flex justify-center">
				<div className="relative">
					<div
						aria-hidden
						className="absolute -inset-8 -z-10 bg-[radial-gradient(circle,rgb(201_162_74/0.22),transparent_65%)] blur-2xl"
					/>
					<div className="moldura relative w-[260px] rotate-[-2deg] bg-carvao p-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] transition duration-700 hover:rotate-0 sm:w-[340px]">
						<Image
							src="/apostila.png"
							alt="Capa da apostila Arte de Fazer Magia: o poder das ervas e dos elementos"
							width={1123}
							height={1586}
							sizes="(min-width: 640px) 340px, 260px"
							className="h-auto w-full"
						/>
					</div>
				</div>
			</div>

			<div>
				{comTitulo ? (
					<Titulo rotulo="Apostila digital" alinhamento="esquerda">
						Arte de Fazer Magia
					</Titulo>
				) : (
					<p className="rotulo mb-6">O que você vai encontrar</p>
				)}
				<p className="text-lg text-osso/85 sm:text-xl">
					<em className="text-ouro-claro">O poder das ervas e dos elementos.</em>{" "}
					Escrita por Gabriel do 7 da Lira, reúne fundamentos, ensinamentos e
					orientações para quem deseja compreender e aplicar esses elementos
					com consciência e responsabilidade.
				</p>

				<ul className="mt-8 space-y-3">
					{APOSTILA_ITENS.map((item) => (
						<li key={item} className="flex gap-4 text-lg text-osso/85">
							<span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-sangue-vivo" />
							{item}
						</li>
					))}
				</ul>

				<div className="mt-10 flex flex-col gap-4 sm:flex-row">
					<Botao href={APOSTILA_LINK} externo variante="ouro">
						<FaWhatsapp size={18} />
						Quero a apostila
					</Botao>
					{verMais && (
						<Botao href="/apostila" variante="fantasma">
							Saber mais
						</Botao>
					)}
				</div>
			</div>
		</div>
	);
}
