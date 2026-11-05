import { TriangleAlert } from "lucide-react";
import { AVISO_FARMACIA } from "@/data/produtos";

export default function AvisoFarmacia({ className }: { className?: string }) {
	return (
		<div
			role="note"
			className={`flex gap-4 border border-ouro/30 bg-ouro/5 p-5 text-base text-osso/85 ${className ?? ""}`}
		>
			<TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-ouro" />
			<p>{AVISO_FARMACIA}</p>
		</div>
	);
}
