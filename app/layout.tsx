import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsappFloating from "@/components/WhatsappFloating";
import { SITE } from "@/lib/site";

const cinzel = Cinzel({
	variable: "--font-cinzel",
	subsets: ["latin"],
	weight: ["400", "600", "700"],
});

const cormorant = Cormorant_Garamond({
	variable: "--font-cormorant",
	subsets: ["latin"],
	weight: ["400", "500", "600"],
	style: ["normal", "italic"],
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE.url),
	title: {
		default: `${SITE.name} · ${SITE.owner}`,
		template: `%s · ${SITE.name}`,
	},
	description: SITE.description,
	openGraph: {
		type: "website",
		locale: "pt_BR",
		siteName: SITE.name,
		title: `${SITE.name} · ${SITE.owner}`,
		description: SITE.description,
		images: [{ url: "/hero.jpg", width: 1024, height: 1536 }],
	},
};

export const viewport: Viewport = {
	themeColor: "#0a0706",
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="pt-BR" className={`${cinzel.variable} ${cormorant.variable}`}>
			<body>
				<a
					href="#conteudo"
					className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-noite focus:px-4 focus:py-2 focus:text-ouro"
				>
					Pular para o conteúdo
				</a>
				<SiteHeader />
				<main id="conteudo">{children}</main>
				<SiteFooter />
				<WhatsappFloating />
				<Analytics />
			</body>
		</html>
	);
}
