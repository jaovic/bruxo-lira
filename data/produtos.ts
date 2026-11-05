export type CategoriaSlug = "oraculos" | "magias" | "farmacia";

export type Categoria = {
	slug: CategoriaSlug;
	nome: string;
	chamada: string;
	descricao: string;
	image: string;
};

export type Produto = {
	slug: string;
	titulo: string;
	descricao: string;
	valor: string;
	image: string;
	categoria: CategoriaSlug;
	destaque?: boolean;
};

export const categorias: Categoria[] = [
	{
		slug: "oraculos",
		nome: "Oráculos",
		chamada: "Ver o que está oculto",
		descricao:
			"Leituras diretas sobre amor, dinheiro, caminhos e destino. O oráculo mostra o que está acontecendo e o que pode ser feito.",
		image: "/oraculos.png",
	},
	{
		slug: "magias",
		nome: "Magias",
		chamada: "Firmar, abrir e proteger",
		descricao:
			"Banhos e pós preparados com fundamento para atração, abertura de caminhos, empoderamento e proteção.",
		image: "/magias.png",
	},
	{
		slug: "farmacia",
		nome: "Farmácia Espiritual",
		chamada: "A cura que vem das ervas",
		descricao:
			"Garrafadas da tradição ancestral, preparadas com ervas sagradas para equilíbrio do corpo, da mente e do espírito.",
		image: "/farmacia.png",
	},
];

export const produtos: Produto[] = [
	// ORÁCULOS
	{
		slug: "dados-da-malandragem",
		titulo: "Dados da Malandragem",
		descricao: "Respostas diretas sobre amor, dinheiro e caminhos.",
		valor: "R$ 150",
		image: "/produtos/dados-da-malandragem.jpeg",
		categoria: "oraculos",
		destaque: true,
	},
	{
		slug: "cartas-cigana",
		titulo: "Cartas Ciganas",
		descricao: "Leitura profunda e detalhada da sua situação.",
		valor: "R$ 200",
		image: "/produtos/cartas-ciganas.jpeg",
		categoria: "oraculos",
		destaque: true,
	},
	{
		slug: "oraculo-ancestral",
		titulo: "Oráculo Ancestral",
		descricao: "Conexão espiritual com guias ancestrais.",
		valor: "R$ 250",
		image: "/produtos/oraculo-ancestral.jpeg",
		categoria: "oraculos",
	},
	{
		slug: "cabala",
		titulo: "Cabala",
		descricao: "Leitura cabalística profunda.",
		valor: "R$ 300",
		image: "/produtos/cabala.jpeg",
		categoria: "oraculos",
	},

	// MAGIAS
	{
		slug: "banho-cigano",
		titulo: "Banho Cigano",
		descricao:
			"Desperta a vitalidade e o entusiasmo, fazendo você se sentir mais vivo e conectado.",
		valor: "R$ 10 (500ml) · R$ 18 (1L)",
		image: "/produtos/banho-cigano.jpeg",
		categoria: "magias",
	},
	{
		slug: "banho-alafia",
		titulo: "Banho Alafia",
		descricao:
			"Banho de atração que desperta a energia da abundância e abre caminhos.",
		valor: "R$ 10 (500ml) · R$ 18 (1L)",
		image: "/produtos/banho-alafia.jpeg",
		categoria: "magias",
		destaque: true,
	},
	{
		slug: "po-abelha-rainha",
		titulo: "Pó Abelha Rainha",
		descricao:
			"Atrai devoção e respeito. Desperta a vontade de te tratar como a verdadeira realeza.",
		valor: "R$ 15",
		image: "/produtos/po-abelha-rainha.jpeg",
		categoria: "magias",
	},
	{
		slug: "po-empoderamento-feminino",
		titulo: "Pó de Empoderamento Feminino",
		descricao:
			"Recupere sua força interior, imponha sua presença e conquiste respeito por onde passar.",
		valor: "R$ 15",
		image: "/produtos/po-feminino.jpg",
		categoria: "magias",
	},
	{
		slug: "po-forca-maior",
		titulo: "Pó Força Maior",
		descricao:
			"Proteção para você e seus bens, como carro, empresa e celular. Dissipa energias negativas.",
		valor: "R$ 15",
		image: "/produtos/po-forca-maior.jpg",
		categoria: "magias",
		destaque: true,
	},
	{
		slug: "po-do-rei",
		titulo: "Pó do Rei",
		descricao:
			"Empoderamento masculino para abrir caminhos e se tornar mais atraente e poderoso.",
		valor: "R$ 15",
		image: "/produtos/po-rei.jpg",
		categoria: "magias",
	},

	// FARMÁCIA ESPIRITUAL
	{
		slug: "garrafada-insonia",
		titulo: "Garrafada Noites de Paz",
		descricao:
			"Ervas calmantes da tradição para silenciar a mente e favorecer um sono tranquilo.",
		valor: "R$ 40",
		image: "/produtos/garrafada-insonia.jpg",
		categoria: "farmacia",
		destaque: true,
	},
	{
		slug: "garrafada-disturbio-emocional",
		titulo: "Garrafada Equilíbrio d'Alma",
		descricao:
			"Composto de ervas voltado ao equilíbrio emocional e à clareza mental.",
		valor: "R$ 40",
		image: "/produtos/garrafada-emocional.jpg",
		categoria: "farmacia",
	},
	{
		slug: "garrafada-libido",
		titulo: "Garrafada Fogo Sagrado",
		descricao:
			"Tônico de ervas para despertar o desejo e a vitalidade, masculina e feminina.",
		valor: "R$ 45",
		image: "/produtos/garrafada-libido.jpg",
		categoria: "farmacia",
	},
	{
		slug: "garrafada-conexao-ancestral",
		titulo: "Garrafada Elo Ancestral",
		descricao:
			"Ervas sagradas que limpam o canal espiritual e fortalecem a conexão com seus guias e raízes.",
		valor: "R$ 40",
		image: "/produtos/garrafada-conexao.jpg",
		categoria: "farmacia",
	},
	{
		slug: "garrafada-ansiedade",
		titulo: "Garrafada Calmaria",
		descricao:
			"Preparo de ervas para acalmar a agitação e o excesso de pensamentos.",
		valor: "R$ 40",
		image: "/produtos/garrafada-ansiedade.jpg",
		categoria: "farmacia",
	},
	{
		slug: "garrafada-respiratoria",
		titulo: "Garrafada Sopro de Vida",
		descricao:
			"Receita tradicional de ervas usada como apoio para as vias respiratórias.",
		valor: "R$ 30",
		image: "/produtos/garrafada-respiratoria.jpg",
		categoria: "farmacia",
	},
	{
		slug: "garrafada-hipertensao",
		titulo: "Garrafada Fluidez",
		descricao:
			"Ervas da tradição voltadas à circulação e ao bem-estar do corpo.",
		valor: "R$ 40",
		image: "/produtos/garrafada-hipertensao.jpg",
		categoria: "farmacia",
	},
	{
		slug: "garrafada-autoestima",
		titulo: "Garrafada Brilho Próprio",
		descricao:
			"Fórmula vibracional para elevar o amor-próprio e a confiança na própria jornada.",
		valor: "R$ 40",
		image: "/produtos/garrafada-autoestima.jpg",
		categoria: "farmacia",
	},
];

export const AVISO_FARMACIA =
	"As garrafadas são preparos tradicionais de uso espiritual e complementar. Não substituem diagnóstico, tratamento ou medicamentos prescritos. Não interrompa nenhum tratamento médico.";

export function getCategoria(slug: string) {
	return categorias.find((c) => c.slug === slug);
}

export function getProdutosDaCategoria(slug: string) {
	return produtos.filter((p) => p.categoria === slug);
}

export function getProduto(categoria: string, slug: string) {
	return produtos.find((p) => p.categoria === categoria && p.slug === slug);
}

export function getDestaques() {
	return produtos.filter((p) => p.destaque);
}
