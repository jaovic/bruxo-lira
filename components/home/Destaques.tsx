import ProdutoCard from "@/components/ProdutoCard";
import Revelar from "@/components/Revelar";
import { Botao, Titulo } from "@/components/ui";
import { getDestaques } from "@/data/produtos";

export default function Destaques() {
	const destaques = getDestaques();
	return (
		<section className="px-5 py-24 sm:py-32">
			<Titulo
				rotulo="Mais procurados"
				descricao="Leituras, banhos, pós e garrafadas que mais saem do altar."
			>
				Trabalhos em destaque
			</Titulo>

			<div className="mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{destaques.map((p, i) => (
					<Revelar key={p.slug} atraso={(i % 3) * 0.1}>
						<ProdutoCard produto={p} mostrarCategoria />
					</Revelar>
				))}
			</div>

			<div className="mt-14 text-center">
				<Botao href="/produtos" variante="fantasma">
					Ver todos os trabalhos
				</Botao>
			</div>
		</section>
	);
}
