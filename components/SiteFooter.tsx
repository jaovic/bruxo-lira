import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { NAV, SITE, whatsappLink } from "@/lib/site";
import { categorias } from "@/data/produtos";
import { Ornamento } from "@/components/ui";

export default function SiteFooter() {
	return (
		<footer className="border-t border-linha bg-carvao">
			<div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
				<div>
					<p className="font-display text-xl font-semibold tracking-[0.18em] text-ouro-claro uppercase">
						{SITE.name}
					</p>
					<p className="mt-2 text-cinza">
						{SITE.owner} · {SITE.lineage}
					</p>
					<p className="mt-6 max-w-sm text-cinza italic">
						Sou aquele que caminha entre o altar e a encruzilhada.
					</p>
				</div>

				<div>
					<p className="rotulo mb-5">Navegar</p>
					<ul className="space-y-2.5">
						{NAV.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									className="text-osso/80 transition hover:text-ouro-claro"
								>
									{item.label}
								</Link>
							</li>
						))}
						{categorias.map((c) => (
							<li key={c.slug}>
								<Link
									href={`/produtos/${c.slug}`}
									className="text-osso/80 transition hover:text-ouro-claro"
								>
									{c.nome}
								</Link>
							</li>
						))}
					</ul>
				</div>

				<div>
					<p className="rotulo mb-5">Contato</p>
					<a
						href={whatsappLink()}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-3 text-osso transition hover:text-ouro-claro"
					>
						<FaWhatsapp size={22} className="text-[#25D366]" />
						{SITE.whatsappDisplay}
					</a>
					<p className="mt-4 text-cinza">
						Atendimento direto comigo, com sigilo absoluto.
					</p>
				</div>
			</div>

			<div className="border-t border-linha px-5 py-8 text-center">
				<Ornamento className="mb-5" />
				<p className="mx-auto max-w-3xl text-sm leading-relaxed text-cinza/80">
					Os trabalhos espirituais e produtos deste site são de natureza
					religiosa e tradicional e não substituem orientação médica,
					psicológica, jurídica ou financeira.
				</p>
				<p className="mt-4 font-display text-[0.65rem] tracking-[0.25em] text-cinza/60 uppercase">
					© {new Date().getFullYear()} {SITE.name} · {SITE.owner}
				</p>
			</div>
		</footer>
	);
}
