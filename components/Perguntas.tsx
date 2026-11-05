import { Plus } from "lucide-react";
import { Titulo } from "@/components/ui";
import { faq } from "@/data/conteudo";

export default function Perguntas() {
	return (
		<section className="px-5 py-24 sm:py-32">
			<Titulo rotulo="Dúvidas" descricao="O que mais me perguntam antes do primeiro atendimento.">
				Perguntas frequentes
			</Titulo>

			<div className="mx-auto mt-14 max-w-3xl divide-y divide-linha border-y border-linha">
				{faq.map((f) => (
					<details key={f.pergunta} className="group py-1">
						<summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-xl text-osso transition hover:text-ouro-claro [&::-webkit-details-marker]:hidden">
							{f.pergunta}
							<Plus
								aria-hidden
								className="size-5 shrink-0 text-ouro transition duration-300 group-open:rotate-45"
							/>
						</summary>
						<p className="pb-6 text-lg text-cinza">{f.resposta}</p>
					</details>
				))}
			</div>
		</section>
	);
}
