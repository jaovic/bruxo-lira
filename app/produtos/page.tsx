import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AbasCategorias from "@/components/AbasCategorias";
import ChamadaFinal from "@/components/ChamadaFinal";
import ProdutoCard from "@/components/ProdutoCard";
import { CabecalhoPagina } from "@/components/ui";
import { categorias, getProdutosDaCategoria } from "@/data/produtos";

export const metadata: Metadata = {
	title: "Trabalhos",
	description:
		"Oráculos, magias e farmácia espiritual: leituras, banhos, pós e garrafadas preparados com fundamento pelo Bruxo Lira.",
};

export default function ProdutosPage() {
	return (
		<>
			<CabecalhoPagina
				rotulo="Altar"
				titulo="Trabalhos"
				descricao="Leituras, banhos, pós e garrafadas. Na dúvida sobre qual escolher, me chame: indico o que faz sentido para o seu caso."
			/>

			<div className="pt-12">
				<AbasCategorias />
			</div>

			{categorias.map((c) => (
				<section
					key={c.slug}
					aria-labelledby={`cat-${c.slug}`}
					className="px-5 py-16 sm:py-20"
				>
					<div className="mx-auto max-w-6xl">
						<div className="mb-10 flex flex-col justify-between gap-4 border-b border-linha pb-6 sm:flex-row sm:items-end">
							<div>
								<p className="rotulo mb-2">{c.chamada}</p>
								<h2
									id={`cat-${c.slug}`}
									className="texto-ouro text-3xl font-semibold"
								>
									{c.nome}
								</h2>
							</div>
							<Link
								href={`/produtos/${c.slug}`}
								className="inline-flex items-center gap-2 font-display text-[0.7rem] tracking-[0.2em] text-cinza uppercase transition hover:text-ouro-claro"
							>
								Ver categoria <ArrowRight size={14} />
							</Link>
						</div>

						<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
							{getProdutosDaCategoria(c.slug).map((p) => (
								<ProdutoCard key={p.slug} produto={p} />
							))}
						</div>
					</div>
				</section>
			))}

			<ChamadaFinal
				titulo="Não sabe por onde começar?"
				texto="Me conte o que está acontecendo. Antes de qualquer trabalho, eu olho o seu caso."
			/>
		</>
	);
}
