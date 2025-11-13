// Estrutura de Dados dos Produtos - Mapeamento de Números para Descrições
var productsData = {
    1: {
        description: "Body Preto Com Alças - Calças Baggy Brown",
        items: ["Body Preto Com Alças", "Calças Baggy Brown"]
    },
    2: {
        description: "Casaco Branco De Malha Curto - Macacão Desportivo Cinza - Botas De Inverno Brancas",
        items: ["Casaco Branco De Malha Curto", "Macacão Desportivo Cinza", "Botas De Inverno Brancas"]
    },
    3: {
        description: "Casaco De Pelo Brown",
        items: ["Casaco De Pelo Brown"]
    },
    4: {
        description: "Casaco Malha Comprido Bege - Top Caicai Branco - Calças Clássicas Brancas - Salto Alto Bege",
        items: ["Casaco Malha Comprido Bege", "Top Caicai Branco", "Calças Clássicas Brancas", "Salto Alto Bege"]
    },
    5: {
        description: "Casaco Napa Comprido - Top Manga Curta Preto - Calções Napa Curtos",
        items: ["Casaco Napa Comprido", "Top Manga Curta Preto", "Calções Napa Curtos"]
    },
    6: {
        description: "Conjunto Casaco E Calças Desportivo Branco",
        items: ["Casaco Desportivo Branco", "Calças Desportivo Branco"]
    },
    7: {
        description: "Conjunto Casaco E Calças Desportivo Preto",
        items: ["Casaco Desportivo Preto", "Calças Desportivo Preto"]
    },
    8: {
        description: "Conjunto Clássico Brown Plus Size",
        items: ["Conjunto Clássico Brown Plus Size"]
    },
    9: {
        description: "Conjunto De Fato De Treino Baggy Red",
        items: ["Fato De Treino Baggy Red"]
    },
    10: {
        description: "Conjunto De Fato De Treino Branco - Mala Branca - Saltos Brancos",
        items: ["Fato De Treino Branco", "Mala Branca", "Saltos Brancos"]
    },
    11: {
        description: "Conjunto De Ganga Plus Size - Camisola Branca",
        items: ["Conjunto De Ganga Plus Size", "Camisola Branca"]
    },
    12: {
        description: "Fato De Treino Brown Plus Size - Sapatilhas Desportivas - Chapéu Rosa",
        items: ["Fato De Treino Brown Plus Size", "Sapatilhas Desportivas", "Chapéu Rosa"]
    },
    13: {
        description: "Macacão De Ganga Escura - Mala Branca - Sapatilhas Desportivas Brancas",
        items: ["Macacão De Ganga Escura", "Mala Branca", "Sapatilhas Desportivas Brancas"]
    },
    14: {
        description: "Top De Inverno Brown - Calças Fato De Treino Brown - Mala Branca",
        items: ["Top De Inverno Brown", "Calças Fato De Treino Brown", "Mala Branca"]
    },
    15: {
        description: "Vestido Cinza Plus Size",
        items: ["Vestido Cinza Plus Size"]
    }
};

// Função para obter dados do produto por número
function getProductData(productNumber) {
    return productsData[productNumber] || null;
}

// Função para obter o caminho da imagem
function getProductImagePath(productNumber) {
    return "img/Roupas/" + productNumber + ".jpg";
}
