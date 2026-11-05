import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Revelar from "@/components/Revelar";
import { Titulo } from "@/components/ui";
import { categorias, getProdutosDaCategoria } from "@/data/produtos";

export default function Caminhos() {
	return (
		<section className="px-5 py-24 sm:py-32">
			<Titulo
				rotulo="Os caminhos"
				descricao="Três portas de trabalho. Cada uma com seu fundamento e seu tempo."
			>
				O que pode ser feito
			</Titulo>

			<div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-3">
				{categorias.map((c, i) => {
					const qtd = getProdutosDaCategoria(c.slug).length;
					return (
						<Revelar key={c.slug} atraso={i * 0.12}>
							<Link
								href={`/produtos/${c.slug}`}
								className="group moldura block h-full bg-carvao transition duration-500 hover:-translate-y-1.5 hover:border-ouro/40 hover:shadow-[0_25px_60px_-25px_rgb(180_35_31/0.7)]"
							>
								<div className="relative aspect-square overflow-hidden">
									<Image
										src={c.image}
										alt={c.nome}
										fill
										sizes="(min-width: 768px) 33vw, 100vw"
										className="object-cover transition duration-700 group-hover:scale-105"
									/>
								</div>
								<div className="p-7">
									<p className="rotulo text-[0.62rem]">
										{qtd} {qtd === 1 ? "opção" : "opções"}
									</p>
									<h3 className="mt-2 text-xl font-semibold text-ouro-claro">
										{c.chamada}
									</h3>
									<p className="mt-3 text-cinza">{c.descricao}</p>
									<span className="mt-6 inline-flex items-center gap-2 font-display text-[0.7rem] tracking-[0.22em] text-osso uppercase transition group-hover:gap-3 group-hover:text-ouro-claro">
										Entrar
										<ArrowRight size={14} />
									</span>
								</div>
							</Link>
						</Revelar>
					);
				})}
			</div>
		</section>
	);
}
