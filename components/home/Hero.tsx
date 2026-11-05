import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { Botao, Ornamento } from "@/components/ui";
import { SITE, whatsappLink } from "@/lib/site";

const pilares = ["Sigilo absoluto", "Atendimento direto", "Fundamento e outorga"];

export default function Hero() {
	return (
		<section className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 md:min-h-[100svh] md:pb-0">
			{/* selo vermelho ao fundo */}
			<div aria-hidden className="absolute inset-0 -z-10">
				<Image
					src="/hero-bg.jpg"
					alt=""
					fill
					priority
					sizes="100vw"
					className="object-cover object-center opacity-40"
				/>
				<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-noite)_75%)]" />
				<div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-noite to-transparent" />
			</div>

			<div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:min-h-[calc(100svh-8rem)] md:grid-cols-[1.15fr_1fr]">
				<div className="order-2 text-center md:order-1 md:text-left">
					<p className="rotulo">{SITE.lineage}</p>

					<h1 className="texto-ouro mt-5 text-5xl font-bold sm:text-6xl lg:text-7xl">
						Bruxo Lira
					</h1>

					<Ornamento className="my-7 md:justify-start" />

					<p className="text-2xl leading-snug text-osso sm:text-[1.7rem]">
						Trabalhos espirituais feitos com fundamento, sigilo absoluto e
						responsabilidade.
					</p>
					<p className="mt-5 max-w-xl text-lg text-cinza max-md:mx-auto sm:text-xl">
						Nada de promessas vazias ou rituais genéricos. Atendimento direto
						comigo, sem intermediários e sem teatro: somente aquilo que
						realmente pode e deve ser feito no seu caso.
					</p>

					<div className="mt-10 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
						<Botao
							href={whatsappLink(
								"Olá, Bruxo Lira. Quero iniciar um atendimento.",
							)}
							externo
						>
							<FaWhatsapp size={18} />
							Iniciar atendimento
						</Botao>
						<Botao href="/produtos" variante="fantasma">
							Ver os trabalhos
						</Botao>
					</div>

					<ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-start">
						{pilares.map((p) => (
							<li
								key={p}
								className="flex items-center gap-2 font-display text-[0.68rem] tracking-[0.22em] text-cinza uppercase"
							>
								<span className="size-1.5 rotate-45 bg-sangue-vivo" />
								{p}
							</li>
						))}
					</ul>
				</div>

				{/* retrato em arco */}
				<div className="order-1 flex justify-center md:order-2">
					<div className="relative">
						<div
							aria-hidden
							className="animar-chama absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle,rgb(180_35_31/0.45),transparent_65%)] blur-2xl"
						/>
						<div className="relative h-[340px] w-[240px] overflow-hidden rounded-t-full border border-ouro/50 p-2 sm:h-[460px] sm:w-[320px]">
							<div className="relative h-full w-full overflow-hidden rounded-t-full">
								<Image
									src="/hero.jpg"
									alt={`${SITE.owner}, o Bruxo Lira`}
									fill
									priority
									sizes="(min-width: 640px) 320px, 240px"
									className="object-cover object-top"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-noite/70 via-transparent to-transparent" />
							</div>
						</div>
						<p className="mt-4 text-center font-display text-xs tracking-[0.3em] text-ouro uppercase">
							{SITE.owner}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
