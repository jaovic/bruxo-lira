import Link from "next/link";
import { categorias } from "@/data/produtos";
import { cn } from "@/lib/utils";

/** Navegação entre "todos" e cada categoria. */
export default function AbasCategorias({ atual }: { atual?: string }) {
	const abas = [
		{ href: "/produtos", label: "Todos", ativo: !atual },
		...categorias.map((c) => ({
			href: `/produtos/${c.slug}`,
			label: c.nome,
			ativo: atual === c.slug,
		})),
	];

	return (
		<nav aria-label="Categorias" className="px-5">
			<ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
				{abas.map((a) => (
					<li key={a.href}>
						<Link
							href={a.href}
							aria-current={a.ativo ? "page" : undefined}
							className={cn(
								"inline-block border px-5 py-2.5 font-display text-[0.7rem] tracking-[0.2em] uppercase transition",
								a.ativo
									? "border-ouro bg-ouro/10 text-ouro-claro"
									: "border-linha text-cinza hover:border-ouro/50 hover:text-osso",
							)}
						>
							{a.label}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}
