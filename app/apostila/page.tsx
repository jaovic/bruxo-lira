import type { Metadata } from "next";
import { FaWhatsapp } from "react-icons/fa";
import Apostila, { APOSTILA_LINK } from "@/components/Apostila";
import Perguntas from "@/components/Perguntas";
import { Botao, CabecalhoPagina, Titulo } from "@/components/ui";

export const metadata: Metadata = {
	title: "Apostila Arte de Fazer Magia",
	description:
		"Apostila digital de Gabriel do 7 da Lira sobre o poder espiritual das ervas e dos elementos.",
	openGraph: { images: ["/apostila.png"] },
};

const elementos = [
	{ nome: "Ervas e folhas", texto: "Para banhos, defumações e limpezas." },
	{ nome: "Flores", texto: "Atração, doçura e abertura do coração." },
	{ nome: "Raízes e cascas", texto: "Firmeza, sustentação e proteção." },
	{ nome: "Grãos", texto: "Prosperidade, fartura e multiplicação." },
];

export default function ApostilaPage() {
	return (
		<>
			<CabecalhoPagina
				rotulo="Apostila digital"
				titulo="Arte de Fazer Magia"
				descricao="O poder das ervas e dos elementos, por Gabriel do 7 da Lira."
			/>

			<section className="overflow-x-clip px-5 py-20 sm:py-28">
				<Apostila comTitulo={false} />
			</section>

			<section className="brilho-vela border-y border-linha px-5 py-20 sm:py-28">
				<Titulo
					rotulo="Os elementos"
					descricao="Conhecimento organizado sobre o que a natureza oferece ao trabalho espiritual."
				>
					O que a terra ensina
				</Titulo>
				<ul className="mx-auto mt-14 grid max-w-5xl gap-px overflow-hidden border border-linha bg-linha sm:grid-cols-2 lg:grid-cols-4">
					{elementos.map((e) => (
						<li key={e.nome} className="bg-noite p-8 text-center">
							<h3 className="text-lg font-semibold tracking-[0.1em] text-ouro-claro uppercase">
								{e.nome}
							</h3>
							<p className="mt-3 text-cinza">{e.texto}</p>
						</li>
					))}
				</ul>
				<div className="mt-14 text-center">
					<Botao href={APOSTILA_LINK} externo variante="ouro">
						<FaWhatsapp size={18} />
						Quero a apostila
					</Botao>
				</div>
			</section>

			<Perguntas />
		</>
	);
}
