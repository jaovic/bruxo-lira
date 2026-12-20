import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Lock, MessageCircle, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import AvisoFarmacia from "@/components/AvisoFarmacia";
import ProdutoCard from "@/components/ProdutoCard";
import { Botao, Ornamento, Titulo } from "@/components/ui";
import {
	getCategoria,
	getProduto,
	getProdutosDaCategoria,
	produtos,
} from "@/data/produtos";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ categoria: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return produtos.map((p) => ({ categoria: p.categoria, slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { categoria, slug } = await params;
	const p = getProduto(categoria, slug);
	if (!p) return {};
	return {
		title: p.titulo,
		description: p.descricao,
		openGraph: { title: p.titulo, description: p.descricao, images: [p.image] },
	};
}

const garantias = [
	{ icone: MessageCircle, texto: "Atendimento direto comigo" },
	{ icone: Sparkles, texto: "Preparado com fundamento" },
	{ icone: Lock, texto: "Sigilo absoluto" },
];

export default async function ProdutoPage({ params }: Props) {
	const { categoria, slug } = await params;
	const produto = getProduto(categoria, slug);
	const cat = getCategoria(categoria);
	if (!produto || !cat) notFound();

	const relacionados = getProdutosDaCategoria(cat.slug)
		.filter((p) => p.slug !== produto.slug)
		.slice(0, 3);

	return (
		<>
			<section className="brilho-vela overflow-x-clip px-5 pt-32 pb-20 sm:pt-40">
				<div className="mx-auto max-w-6xl">
					<nav aria-label="Trilha" className="mb-10">
						<ol className="flex flex-wrap items-center gap-2 font-display text-[0.68rem] tracking-[0.2em] text-cinza uppercase">
							<li>
								<Link href="/produtos" className="hover:text-ouro-claro">
									Trabalhos
								</Link>
							</li>
							<li aria-hidden>
								<ChevronRight size={12} />
							</li>
							<li>
								<Link
									href={`/produtos/${cat.slug}`}
									className="hover:text-ouro-claro"
								>
									{cat.nome}
								</Link>
							</li>
							<li aria-hidden>
								<ChevronRight size={12} />
							</li>
							<li aria-current="page" className="text-ouro-claro">
								{produto.titulo}
							</li>
						</ol>
					</nav>

					<div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
						<div className="relative">
							<div
								aria-hidden
								className="absolute -inset-6 -z-10 bg-[radial-gradient(circle,rgb(180_35_31/0.35),transparent_65%)] blur-2xl"
							/>
							<div className="moldura relative aspect-square overflow-hidden bg-carvao">
								<Image
									src={produto.image}
									alt={produto.titulo}
									fill
									priority
									sizes="(min-width: 768px) 50vw, 100vw"
									className="object-cover"
								/>
							</div>
						</div>

						<div>
							<p className="rotulo">{cat.nome}</p>
							<h1 className="texto-ouro mt-4 text-4xl font-semibold max-[374px]:text-3xl sm:text-5xl">
								{produto.titulo}
							</h1>
							<Ornamento className="my-7 justify-start" />
							<p className="text-xl text-osso/90">{produto.descricao}</p>

							<p className="mt-8 font-display text-2xl font-semibold text-ouro-claro sm:text-3xl">
								{produto.valor}
							</p>

							<Botao
								href={whatsappLink(
									`Olá, Bruxo Lira. Tenho interesse em: ${produto.titulo} (${produto.valor}).`,
								)}
								externo
								className="mt-8 w-full max-[359px]:px-5 sm:w-auto"
							>
								<FaWhatsapp size={18} />
								Iniciar atendimento
							</Botao>

							<ul className="mt-10 grid gap-3 border-t border-linha pt-8 sm:grid-cols-3">
								{garantias.map(({ icone: Icone, texto }) => (
									<li
										key={texto}
										className="flex items-center gap-3 text-base text-cinza"
									>
										<Icone aria-hidden className="size-4 shrink-0 text-ouro" />
										{texto}
									</li>
								))}
							</ul>

							{cat.slug === "farmacia" && <AvisoFarmacia className="mt-8" />}
						</div>
					</div>
				</div>
			</section>

			{relacionados.length > 0 && (
				<section className="border-t border-linha px-5 py-20 sm:py-24">
					<Titulo rotulo={cat.nome}>Do mesmo altar</Titulo>
					<div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{relacionados.map((p) => (
							<ProdutoCard key={p.slug} produto={p} />
						))}
					</div>
				</section>
			)}
		</>
	);
}
