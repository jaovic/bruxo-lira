"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, X } from "lucide-react";
import { NAV, SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

function assinarRolagem(aviso: () => void) {
	window.addEventListener("scroll", aviso, { passive: true });
	return () => window.removeEventListener("scroll", aviso);
}

export default function SiteHeader() {
	const pathname = usePathname();
	const [aberto, setAberto] = useState(false);
	const rolou = useSyncExternalStore(
		assinarRolagem,
		() => window.scrollY > 24,
		() => false,
	);
	const fechar = () => setAberto(false);

	// trava a rolagem da página com o menu móvel aberto
	useEffect(() => {
		document.body.style.overflow = aberto ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [aberto]);

	const ativo = (href: string) =>
		href === "/" ? pathname === "/" : pathname.startsWith(href);

	return (
		<header
			className={cn(
				"fixed inset-x-0 top-0 z-50 transition-all duration-500",
				rolou || aberto
					? "border-b border-linha bg-noite/90 backdrop-blur-md"
					: "bg-linear-to-b from-noite/80 to-transparent",
			)}
		>
			<div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
				<Link href="/" onClick={fechar} className="group flex items-center gap-3">
					<Selo />
					<span className="font-display text-lg font-semibold tracking-[0.18em] text-ouro-claro uppercase">
						{SITE.name}
					</span>
				</Link>

				<nav aria-label="Principal" className="hidden md:block">
					<ul className="flex items-center gap-8">
						{NAV.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									aria-current={ativo(item.href) ? "page" : undefined}
									className={cn(
										"font-display text-[0.72rem] tracking-[0.24em] uppercase transition-colors",
										ativo(item.href)
											? "text-ouro-claro"
											: "text-cinza hover:text-osso",
									)}
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<a
					href={whatsappLink("Olá, Bruxo Lira. Quero iniciar um atendimento.")}
					target="_blank"
					rel="noopener noreferrer"
					className="hidden border border-sangue-vivo/60 bg-sangue/80 px-5 py-2.5 font-display text-[0.7rem] font-semibold tracking-[0.2em] text-osso uppercase transition hover:bg-sangue-vivo md:inline-block"
				>
					Atendimento
				</a>

				<button
					type="button"
					onClick={() => setAberto((v) => !v)}
					aria-expanded={aberto}
					aria-controls="menu-movel"
					aria-label={aberto ? "Fechar menu" : "Abrir menu"}
					className="p-2 text-ouro-claro md:hidden"
				>
					{aberto ? <X size={26} /> : <Menu size={26} />}
				</button>
			</div>

			{aberto && (
				<nav
					id="menu-movel"
					aria-label="Menu"
					className="h-[calc(100dvh-4.5rem)] border-t border-linha bg-noite px-5 py-10 md:hidden"
				>
					<ul className="flex flex-col items-center gap-7">
						{NAV.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									onClick={fechar}
									className={cn(
										"font-display text-xl tracking-[0.18em] uppercase",
										ativo(item.href) ? "text-ouro-claro" : "text-osso",
									)}
								>
									{item.label}
								</Link>
							</li>
						))}
						<li className="pt-4">
							<a
								href={whatsappLink(
									"Olá, Bruxo Lira. Quero iniciar um atendimento.",
								)}
								target="_blank"
								rel="noopener noreferrer"
								onClick={fechar}
								className="inline-block border border-sangue-vivo/60 bg-sangue px-8 py-4 font-display text-sm font-semibold tracking-[0.2em] text-osso uppercase"
							>
								Iniciar atendimento
							</a>
						</li>
					</ul>
				</nav>
			)}
		</header>
	);
}

function Selo() {
	return (
		<svg
			aria-hidden
			width="30"
			height="30"
			viewBox="0 0 40 40"
			className="text-ouro transition-transform duration-700 group-hover:rotate-180"
		>
			<circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" />
			<circle
				cx="20"
				cy="20"
				r="13"
				fill="none"
				stroke="currentColor"
				strokeOpacity="0.5"
			/>
			<path
				d="M20 4 L24 20 L20 36 L16 20 Z M4 20 L20 16 L36 20 L20 24 Z"
				fill="none"
				stroke="currentColor"
			/>
			<circle cx="20" cy="20" r="2.5" fill="#b4231f" />
		</svg>
	);
}
