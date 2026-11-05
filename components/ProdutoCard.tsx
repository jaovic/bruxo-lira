import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCategoria, type Produto } from "@/data/produtos";

export default function ProdutoCard({
	produto,
	mostrarCategoria = false,
}: {
	produto: Produto;
	mostrarCategoria?: boolean;
}) {
	const categoria = getCategoria(produto.categoria);

	return (
		<Link
			href={`/produtos/${produto.categoria}/${produto.slug}`}
			className="group moldura flex h-full flex-col bg-carvao transition duration-500 hover:-translate-y-1 hover:border-ouro/40 hover:shadow-[0_20px_50px_-20px_rgb(180_35_31/0.6)]"
		>
			<div className="relative aspect-square overflow-hidden">
				<Image
					src={produto.image}
					alt={produto.titulo}
					fill
					sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
					className="object-cover transition duration-700 group-hover:scale-105"
				/>
				<div className="absolute inset-0 bg-linear-to-t from-carvao via-transparent to-transparent" />
			</div>

			<div className="flex flex-1 flex-col p-6">
				{mostrarCategoria && categoria && (
					<p className="rotulo mb-2 text-[0.62rem]">{categoria.nome}</p>
				)}
				<h3 className="text-lg font-semibold text-ouro-claro">
					{produto.titulo}
				</h3>
				<p className="mt-2 text-[1.05rem] leading-snug text-cinza">
					{produto.descricao}
				</p>
				<div className="mt-auto flex items-end justify-between gap-4 pt-6">
					<p className="font-display text-sm font-semibold tracking-wide text-osso">
						{produto.valor}
					</p>
					<ArrowUpRight
						aria-hidden
						className="size-5 shrink-0 text-ouro transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					/>
				</div>
			</div>
		</Link>
	);
}
