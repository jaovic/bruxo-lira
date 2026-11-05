import CarrosselPrints from "@/components/CarrosselPrints";
import Revelar from "@/components/Revelar";
import { Botao, Titulo } from "@/components/ui";
import { prints, relatos } from "@/data/conteudo";

export default function Relatos() {
	const citacoes = relatos.slice(0, 3);
	return (
		<section className="border-y border-linha bg-brasa px-5 py-24 sm:py-32">
			<Titulo
				rotulo="Quem já passou por aqui"
				descricao="Palavras de quem passou pelo atendimento."
			>
				Relatos de clientes
			</Titulo>

			<div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
				{citacoes.map((r, i) => (
					<Revelar key={r} atraso={i * 0.1}>
						<figure className="moldura h-full bg-noite/60 p-8">
							<span
								aria-hidden
								className="font-display text-5xl leading-none text-sangue-vivo"
							>
								“
							</span>
							<blockquote className="mt-2 text-xl text-osso/90 italic">
								{r}
							</blockquote>
						</figure>
					</Revelar>
				))}
			</div>

			<div className="mt-20">
				<CarrosselPrints prints={prints} />
			</div>

			<div className="mt-12 text-center">
				<Botao href="/relatos" variante="fantasma">
					Ver todos os relatos
				</Botao>
			</div>
		</section>
	);
}
