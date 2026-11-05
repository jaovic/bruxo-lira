import type { Metadata } from "next";
import Image from "next/image";
import ChamadaFinal from "@/components/ChamadaFinal";
import { CabecalhoPagina, Ornamento } from "@/components/ui";

export const metadata: Metadata = {
	title: "Manifesto",
	description:
		"A caminhada espiritual de Gabriel Ribeiro, o Bruxo Lira: da Umbanda à Quimbanda Ancestral, e a herança que carrega no sangue.",
};

const capitulos = [
	{
		titulo: "A caminhada",
		paragrafos: [
			"Há quatro anos iniciei minha caminhada consciente na Umbanda, numa busca diária, assídua e silenciosa pelos mistérios do invisível. Atravessei casas, correntes e provas até firmar meus pés na Casa de Umbanda Pai Oxalá, onde, há três anos, me foram proporcionadas vivências e experiências incríveis.",
			"Ali também me foi confiado o atabaque, o coração vivo da gira. Desde o dia em que fui autorizado, sustento com meu toque, com amor e muita energia, os portais por onde os guias descem. Hoje, mais de cem almas são acolhidas, curadas e realinhadas a cada sessão.",
			"Fui iniciado no Reiki pela linhagem do mestre Mikao Usui e honrei essa porta. Ainda assim, compreendi que aquela não era a raiz da minha alma. A minha raiz estava no sangue, nos mortos e nas encruzilhadas do tempo.",
		],
	},
	{
		titulo: "A encruzilhada",
		paragrafos: [
			"Então fui encontrado pela Quimbanda Luciferiana. Recebi chaves, selos e outorgas e fui marcado como bruxo quimbandeiro. Porém, ao perceber caminhos que não correspondiam à verdade do meu espírito e intenções que não caminhavam em retidão, segui adiante.",
			"Busquei a fonte mais profunda e me batizei na Quimbanda Ancestral, templo de Quimbanda Rei 7 da Lira, onde os Exus primordiais caminham, os mortos falam e a magia não se aprende: se desperta.",
			"Realizo atendimentos oraculares, feitiçarias, curas, abertura de caminhos, sorte, prosperidade, proteção, equilíbrio mental e reorganização do destino. Não opero por vaidade, mas por fundamento, pacto e autorização espiritual.",
		],
	},
	{
		titulo: "A herança",
		destaque: "Minha força não vem apenas do que aprendi; vem do que herdei.",
		paragrafos: [
			"Na minha ancestralidade paterna, meu tataravô era magista de guerra e defesa, capaz de proteger um território inteiro, a quilômetros de distância, com mirongas e feitiços firmados nos caminhos. Minha avó, com suas garrafadas milagrosas, curava onde a matéria não alcança. Meu tio, com mais de trinta e cinco anos no Candomblé Angola, é coluna viva da minha linhagem.",
			"Na minha linhagem materna, herdei a fé mística e inabalável: mulheres que rezam, sonham e pressentem. Desde meu nascimento, fui passado por benzimentos, cruzamentos e selamentos que foram cruciais para minha saúde e evolução espiritual, para sobreviver ao que outros não sobreviveriam.",
			"Minha mãe recebe sonhos que não pertencem a este mundo. Minha avó antevia acontecimentos antes que o tempo os revelasse. Meu avô, homem devoto aos santos católicos, os buscava, cultuava e lembrava com devoção verdadeira, sustentando no altar a força da fé ancestral.",
		],
	},
];

export default function ManifestoPage() {
	return (
		<>
			<CabecalhoPagina
				rotulo="Gabriel Ribeiro · Bruxo Lira"
				titulo="Manifesto Espiritual"
				descricao="Eu sou continuidade de um pacto antigo."
			/>

			<article className="px-5 py-20 sm:py-28">
				<div className="mx-auto max-w-3xl">
					<div className="float-right mb-6 ml-8 hidden w-56 sm:block">
						<div className="moldura relative aspect-[2/3] overflow-hidden rounded-t-full bg-carvao p-1.5">
							<div className="relative h-full w-full overflow-hidden rounded-t-full">
								<Image
									src="/hero.jpg"
									alt="Gabriel Ribeiro"
									fill
									sizes="224px"
									className="object-cover object-top"
								/>
							</div>
						</div>
					</div>

					{capitulos.map((cap, i) => (
						<section key={cap.titulo} className={i > 0 ? "mt-20" : ""}>
							<p className="rotulo mb-3">
								{["Primeiro", "Segundo", "Terceiro"][i]} movimento
							</p>
							<h2 className="texto-ouro text-3xl font-semibold">
								{cap.titulo}
							</h2>
							<Ornamento className="my-6 justify-start" />

							{cap.destaque && (
								<p className="mb-8 text-2xl text-ouro-claro italic sm:text-3xl">
									{cap.destaque}
								</p>
							)}

							<div className="space-y-6 text-xl leading-relaxed text-osso/85">
								{cap.paragrafos.map((p, j) => (
									<p
										key={j}
										className={
											i === 0 && j === 0
												? "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-sangue-vivo"
												: undefined
										}
									>
										{p}
									</p>
								))}
							</div>
						</section>
					))}

					<section className="clear-both mt-24 border-y border-linha py-16 text-center">
						<p className="text-2xl font-semibold text-osso">
							Eu sou continuidade de um pacto antigo.
						</p>
						<div className="mt-8 space-y-2 text-xl text-cinza italic">
							<p>Sou aquele que caminha entre o altar e a encruzilhada.</p>
							<p>Sou aquele que acende velas para o céu e para os mortos.</p>
							<p>Sou portador de chaves, herdeiro de feitiços e voz de Exu.</p>
						</div>
						<Ornamento className="my-10" />
						<p className="texto-ouro font-display text-3xl font-semibold sm:text-4xl">
							Não sigo este caminho.
							<br />
							Eu sou este caminho.
						</p>
					</section>
				</div>
			</article>

			<ChamadaFinal />
		</>
	);
}
