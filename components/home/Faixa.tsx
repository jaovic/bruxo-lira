import { servicos } from "@/data/conteudo";

/** Faixa contínua com os tipos de trabalho. */
export default function Faixa() {
	const itens = [...servicos, ...servicos];
	return (
		<div className="overflow-hidden border-y border-linha bg-carvao py-5">
			<ul
				className="animar-desfile flex w-max items-center gap-10"
				aria-label="Tipos de trabalho"
			>
				{itens.map((s, i) => (
					<li
						key={i}
						aria-hidden={i >= servicos.length}
						className="flex items-center gap-10 font-display text-sm tracking-[0.28em] whitespace-nowrap text-osso/80 uppercase"
					>
						{s}
						<span className="size-1.5 rotate-45 bg-ouro" />
					</li>
				))}
			</ul>
		</div>
	);
}
