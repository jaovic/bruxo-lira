import type { MetadataRoute } from "next";
import { categorias, produtos } from "@/data/produtos";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
	const rotas = ["", "/produtos", "/apostila", "/relatos", "/manifesto"];
	return [
		...rotas.map((r) => ({ url: `${SITE.url}${r}` })),
		...categorias.map((c) => ({ url: `${SITE.url}/produtos/${c.slug}` })),
		...produtos.map((p) => ({
			url: `${SITE.url}/produtos/${p.categoria}/${p.slug}`,
		})),
	];
}
