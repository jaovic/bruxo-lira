import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AbasCategorias from "@/components/AbasCategorias";
import AvisoFarmacia from "@/components/AvisoFarmacia";
import ChamadaFinal from "@/components/ChamadaFinal";
import ProdutoCard from "@/components/ProdutoCard";
import { CabecalhoPagina } from "@/components/ui";
import {
	categorias,
	getCategoria,
	getProdutosDaCategoria,
} from "@/data/produtos";

type Props = { params: Promise<{ categoria: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return categorias.map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { categoria } = await params;
	const c = getCategoria(categoria);
	if (!c) return {};
	return { title: c.nome, description: c.descricao };
}

export default async function CategoriaPage({ params }: Props) {
	const { categoria } = await params;
	const c = getCategoria(categoria);
	if (!c) notFound();

	const lista = getProdutosDaCategoria(c.slug);

	return (
		<>
			<CabecalhoPagina rotulo={c.chamada} titulo={c.nome} descricao={c.descricao} />

			<div className="pt-12">
				<AbasCategorias atual={c.slug} />
			</div>

			<section className="px-5 py-16 sm:py-20">
				<div className="mx-auto max-w-6xl">
					{c.slug === "farmacia" && <AvisoFarmacia className="mb-10" />}
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{lista.map((p) => (
							<ProdutoCard key={p.slug} produto={p} />
						))}
					</div>
				</div>
			</section>

			<ChamadaFinal
				titulo="Dúvida sobre qual escolher?"
				texto="Me chame e conte o seu caso. Indico somente o que faz sentido para você."
				mensagem={`Olá, Bruxo Lira. Tenho dúvidas sobre ${c.nome}.`}
			/>
		</>
	);
}
