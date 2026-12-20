"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Carrossel dos prints de conversas com clientes. */
export default function CarrosselPrints({ prints }: { prints: string[] }) {
	const [indice, setIndice] = useState(0);
	const total = prints.length;

	const ir = useCallback(
		(passo: number) => setIndice((i) => (i + passo + total) % total),
		[total],
	);

	useEffect(() => {
		const tecla = (e: KeyboardEvent) => {
			const alvo = e.target as HTMLElement | null;
			if (!alvo?.closest?.("[data-carrossel]")) return;
			if (e.key === "ArrowLeft") ir(-1);
			if (e.key === "ArrowRight") ir(1);
		};
		window.addEventListener("keydown", tecla);
		return () => window.removeEventListener("keydown", tecla);
	}, [ir]);

	// mostra o print atual e os vizinhos em telas maiores
	const vizinhos = [-1, 0, 1].map((d) => (indice + d + total) % total);

	return (
		<div
			data-carrossel
			role="region"
			aria-roledescription="carrossel"
			aria-label="Prints de conversas com clientes"
			className="mx-auto max-w-4xl"
		>
			<div className="relative flex items-center justify-center gap-4 max-[390px]:gap-2 sm:gap-6">
				<BotaoSeta direcao="anterior" onClick={() => ir(-1)} />

				<div className="flex items-center justify-center gap-5">
					{vizinhos.map((i, pos) => (
						<div
							key={`${i}-${pos}`}
							className={cn(
								"moldura relative aspect-[9/16] shrink-0 overflow-hidden bg-carvao transition-all duration-500",
								pos === 1
									? "w-[230px] max-[390px]:w-[min(230px,calc(100vw-9rem))] sm:w-[280px] md:w-[300px]"
									: "hidden w-[200px] opacity-35 blur-[1px] md:block",
							)}
							aria-hidden={pos !== 1}
						>
							<Image
								src={prints[i]}
								alt={pos === 1 ? `Relato de cliente ${i + 1} de ${total}` : ""}
								fill
								sizes="300px"
								className="object-cover object-top"
								priority={pos === 1 && indice === 0}
							/>
						</div>
					))}
				</div>

				<BotaoSeta direcao="proximo" onClick={() => ir(1)} />
			</div>

			<p
				aria-live="polite"
				className="mt-6 text-center font-display text-xs tracking-[0.3em] text-cinza"
			>
				{String(indice + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
			</p>
		</div>
	);
}

function BotaoSeta({
	direcao,
	onClick,
}: {
	direcao: "anterior" | "proximo";
	onClick: () => void;
}) {
	const Icone = direcao === "anterior" ? ChevronLeft : ChevronRight;
	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={direcao === "anterior" ? "Print anterior" : "Próximo print"}
			className="flex size-11 shrink-0 items-center justify-center rounded-full border border-linha bg-noite/80 text-ouro-claro transition hover:border-ouro/60 hover:bg-ouro/10"
		>
			<Icone size={22} />
		</button>
	);
}
