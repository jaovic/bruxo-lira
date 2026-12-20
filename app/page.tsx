import Hero from "@/components/home/Hero";
import Faixa from "@/components/home/Faixa";
import Caminhos from "@/components/home/Caminhos";
import QuemConduz from "@/components/home/QuemConduz";
import ComoFunciona from "@/components/home/ComoFunciona";
import Destaques from "@/components/home/Destaques";
import Relatos from "@/components/home/Relatos";
import Apostila from "@/components/Apostila";
import Perguntas from "@/components/Perguntas";
import ChamadaFinal from "@/components/ChamadaFinal";

export default function Home() {
	return (
		<>
			<Hero />
			<Faixa />
			<Caminhos />
			<QuemConduz />
			<ComoFunciona />
			<Destaques />
			<section className="brilho-vela overflow-x-clip border-t border-linha px-5 py-24 sm:py-32">
				<Apostila verMais />
			</section>
			<Relatos />
			<Perguntas />
			<ChamadaFinal />
		</>
	);
}
