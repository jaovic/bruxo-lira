import type { Metadata } from "next";
import CarrosselPrints from "@/components/CarrosselPrints";
import ChamadaFinal from "@/components/ChamadaFinal";
import Revelar from "@/components/Revelar";
import { CabecalhoPagina, Titulo } from "@/components/ui";
import { prints, relatos } from "@/data/conteudo";

export const metadata: Metadata = {
	title: "Relatos",
	description:
		"Relatos e conversas de clientes atendidos pelo Bruxo Lira.",
};

export default function RelatosPage() {
	return (
		<>
			<CabecalhoPagina
				rotulo="Quem já passou por aqui"
				titulo="Relatos de clientes"
				descricao="Palavras de quem confiou o seu caso ao atendimento."
			/>

			<section className="px-5 py-20 sm:py-24">
				<div className="mx-auto max-w-6xl columns-1 gap-6 sm:columns-2 lg:columns-3">
					{relatos.map((r, i) => (
						<Revelar key={r} atraso={(i % 3) * 0.08} className="mb-6 break-inside-avoid">
							<figure className="moldura bg-carvao p-8">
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
			</section>

			<section className="border-t border-linha bg-brasa px-5 py-20 sm:py-28">
				<Titulo rotulo="Conversas" descricao="Prints das conversas com clientes.">
					Direto do WhatsApp
				</Titulo>
				<div className="mt-14">
					<CarrosselPrints prints={prints} />
				</div>
			</section>

			<ChamadaFinal
				titulo="O próximo relato pode ser o seu"
				texto="Conte o que você está vivendo. Eu olho o seu caso e digo o que pode ser feito."
			/>
		</>
	);
}
