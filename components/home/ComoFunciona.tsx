import Revelar from "@/components/Revelar";
import { Titulo } from "@/components/ui";
import { passos } from "@/data/conteudo";

const numerais = ["I", "II", "III", "IV"];

export default function ComoFunciona() {
	return (
		<section className="brilho-vela px-5 py-24 sm:py-32">
			<Titulo
				rotulo="O atendimento"
				descricao="Sem fórmulas prontas. Cada caso é olhado de perto antes de qualquer trabalho."
			>
				Como funciona
			</Titulo>

			<ol className="mx-auto mt-16 grid max-w-6xl gap-px overflow-hidden border border-linha bg-linha sm:grid-cols-2 lg:grid-cols-4">
				{passos.map((p, i) => (
					<li key={p.titulo} className="bg-noite">
						<Revelar atraso={i * 0.1} className="h-full p-8">
							<p className="font-display text-4xl text-sangue-vivo/80">
								{numerais[i]}
							</p>
							<h3 className="mt-5 text-lg font-semibold tracking-[0.12em] text-ouro-claro uppercase">
								{p.titulo}
							</h3>
							<p className="mt-3 text-cinza">{p.texto}</p>
						</Revelar>
					</li>
				))}
			</ol>
		</section>
	);
}
