import { Botao, Ornamento } from "@/components/ui";

export default function NotFound() {
	return (
		<section className="brilho-vela flex min-h-[80svh] flex-col items-center justify-center px-5 pt-24 text-center">
			<p className="rotulo">Erro 404</p>
			<h1 className="texto-ouro mt-5 text-4xl font-semibold sm:text-5xl">
				Caminho fechado
			</h1>
			<Ornamento className="my-7" />
			<p className="max-w-md text-xl text-cinza">
				Esta página não existe ou mudou de lugar. Volte à encruzilhada e
				escolha outra direção.
			</p>
			<div className="mt-10 flex flex-col gap-4 sm:flex-row">
				<Botao href="/">Voltar ao início</Botao>
				<Botao href="/produtos" variante="fantasma">
					Ver os trabalhos
				</Botao>
			</div>
		</section>
	);
}
