import Image from "next/image";
import Revelar from "@/components/Revelar";
import { Botao, Titulo } from "@/components/ui";
import { linhagem } from "@/data/conteudo";

export default function QuemConduz() {
	return (
		<section className="relative isolate overflow-hidden border-y border-linha bg-brasa px-5 py-24 sm:py-32">
			<div aria-hidden className="absolute inset-0 -z-10 opacity-[0.12]">
				<Image
					src="/bg-textura.jpg"
					alt=""
					fill
					sizes="100vw"
					className="object-cover"
				/>
			</div>

			<div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:items-center">
				<div>
					<Titulo rotulo="Quem conduz" alinhamento="esquerda">
						Herdeiro de um pacto antigo
					</Titulo>
					<div className="space-y-5 text-lg text-osso/85 sm:text-xl">
						<p>
							Sou Gabriel Ribeiro. Minha força não vem apenas do que aprendi:
							vem do que herdei. Um tataravô magista de guerra e defesa, uma
							avó de garrafadas que curavam onde a matéria não alcança, um tio
							com mais de trinta e cinco anos no Candomblé Angola.
						</p>
						<p>
							Não opero por vaidade, mas por fundamento, pacto e autorização
							espiritual.
						</p>
					</div>

					<blockquote className="my-10 border-l-2 border-sangue-vivo pl-6">
						<p className="text-2xl text-ouro-claro italic sm:text-3xl">
							Não sigo este caminho. Eu sou este caminho.
						</p>
					</blockquote>

					<Botao href="/manifesto" variante="fantasma">
						Ler o manifesto completo
					</Botao>
				</div>

				{/* linha do tempo da caminhada */}
				<ol className="relative ml-3 border-l border-ouro/30">
					{linhagem.map((l, i) => (
						<li key={l.marco} className="relative pb-10 pl-10 last:pb-0">
							<Revelar atraso={i * 0.1}>
								<span
									aria-hidden
									className={`absolute top-1.5 -left-[7px] size-3.5 rotate-45 border ${
										i === linhagem.length - 1
											? "border-sangue-vivo bg-sangue-vivo shadow-[0_0_14px_rgb(180_35_31)]"
											: "border-ouro bg-noite"
									}`}
								/>
								<p className="rotulo text-[0.65rem]">
									{String(i + 1).padStart(2, "0")}
								</p>
								<h3 className="mt-1 text-xl font-semibold text-ouro-claro">
									{l.marco}
								</h3>
								<p className="mt-2 text-cinza">{l.texto}</p>
							</Revelar>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
