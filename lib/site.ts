export const SITE = {
	name: "Bruxo Lira",
	owner: "Gabriel Ribeiro",
	lineage: "Quimbanda Ancestral · Templo Rei 7 da Lira",
	description:
		"Trabalhos espirituais com fundamento, sigilo e responsabilidade. Oráculos, magias, farmácia espiritual e atendimento direto com Gabriel Ribeiro, o Bruxo Lira.",
	url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
	whatsapp: "5531975113397",
	whatsappDisplay: "(31) 97511-3397",
} as const;

export const NAV = [
	{ href: "/", label: "Início" },
	{ href: "/produtos", label: "Trabalhos" },
	{ href: "/apostila", label: "Apostila" },
	{ href: "/relatos", label: "Relatos" },
	{ href: "/manifesto", label: "Manifesto" },
] as const;

export function whatsappLink(message?: string) {
	const base = `https://wa.me/${SITE.whatsapp}`;
	return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
