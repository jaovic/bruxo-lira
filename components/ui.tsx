import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variante = "brasa" | "ouro" | "fantasma";

const variantes: Record<Variante, string> = {
	brasa:
		"bg-sangue text-osso border border-sangue-vivo/60 shadow-[0_0_30px_-6px_rgb(180_35_31/0.7)] hover:bg-sangue-vivo hover:shadow-[0_0_40px_-4px_rgb(180_35_31/0.9)]",
	ouro: "bg-ouro text-noite border border-ouro-claro/60 hover:bg-ouro-claro",
	fantasma:
		"border border-linha text-ouro-claro hover:border-ouro/60 hover:bg-ouro/5",
};

type BotaoProps = ComponentProps<typeof Link> & {
	variante?: Variante;
	externo?: boolean;
};

/** Link com aparência de botão. Use `externo` para abrir em nova aba (WhatsApp). */
export function Botao({
	variante = "brasa",
	externo,
	className,
	children,
	...props
}: BotaoProps) {
	return (
		<Link
			{...props}
			{...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
			className={cn(
				"inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-display text-[0.8rem] font-semibold uppercase tracking-[0.2em] transition-all duration-300",
				variantes[variante],
				className,
			)}
		>
			{children}
		</Link>
	);
}

/** Pequeno ornamento: losango entre duas linhas. */
export function Ornamento({ className }: { className?: string }) {
	return (
		<div
			aria-hidden
			className={cn("flex items-center justify-center gap-3", className)}
		>
			<span className="h-px w-12 bg-linear-to-r from-transparent to-ouro/60" />
			<svg width="14" height="14" viewBox="0 0 14 14" className="text-ouro">
				<path d="M7 0 L14 7 L7 14 L0 7 Z" fill="none" stroke="currentColor" />
				<path d="M7 4 L10 7 L7 10 L4 7 Z" fill="currentColor" />
			</svg>
			<span className="h-px w-12 bg-linear-to-l from-transparent to-ouro/60" />
		</div>
	);
}

export function Titulo({
	rotulo,
	children,
	descricao,
	alinhamento = "centro",
	as: Tag = "h2",
}: {
	rotulo?: string;
	children: ReactNode;
	descricao?: ReactNode;
	alinhamento?: "centro" | "esquerda";
	as?: "h1" | "h2";
}) {
	const centro = alinhamento === "centro";
	return (
		<div className={cn("max-w-2xl", centro && "mx-auto text-center")}>
			{rotulo && <p className="rotulo mb-4">{rotulo}</p>}
			<Tag
				className={cn(
					"texto-ouro font-semibold",
					Tag === "h1"
						? "text-4xl sm:text-5xl md:text-6xl"
						: "text-3xl sm:text-4xl md:text-[2.75rem]",
				)}
			>
				{children}
			</Tag>
			<Ornamento className={cn("my-6", !centro && "justify-start")} />
			{descricao && (
				<p className="text-lg text-cinza sm:text-xl">{descricao}</p>
			)}
		</div>
	);
}

/** Cabeçalho das páginas internas. */
export function CabecalhoPagina({
	rotulo,
	titulo,
	descricao,
}: {
	rotulo: string;
	titulo: ReactNode;
	descricao?: ReactNode;
}) {
	return (
		<section className="brilho-vela relative overflow-hidden border-b border-linha px-5 pt-36 pb-16 sm:pt-44 sm:pb-20">
			<Titulo as="h1" rotulo={rotulo} descricao={descricao}>
				{titulo}
			</Titulo>
		</section>
	);
}
