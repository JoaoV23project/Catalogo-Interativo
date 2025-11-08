let produtos = [];
let ordemCrescente = true;
const container = document.getElementById("produtosContainer");
const searchInput = document.getElementById("searchInput");

// Função para buscar produtos da API
async function carregarProdutos() {
    try {
        const resposta = await fetch("https://fakestoreapi.com/products");
        produtos = await resposta.json();
        exibirProdutos(produtos);
    } catch (erro) {
        container.innerHTML = "<p>Erro ao carregar produtos.</p>";
        console.error(erro);
    }
}

function exibirProdutos(lista) {
    container.innerHTML = "";
    if (lista.length === 0) {
        container.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    lista.forEach(p => {
        const div = document.createElement("div");
        div.classList.add("produto");
        div.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>R$ ${p.price.toFixed(2)}</p>
    `;
        container.appendChild(div);
    });
}

function ordenarNome() {
    let nome = document.getElementById('ordenarNome');
    produtos.sort((a, b) => ordemCrescente
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title));
    ordemCrescente = !ordemCrescente;
    if (nome.textContent === 'Ordenar por Nome') {
        nome.textContent = 'Ordenar por Nome invertido';
    }
    else {
        nome.textContent = 'Ordenar por Nome';
    }
    exibirProdutos(produtos);
}

function ordenarPreco() {
    let preco = document.getElementById('ordenarPreco');
    produtos.sort((a, b) => ordemCrescente
        ? a.price - b.price
        : b.price - a.price);
    ordemCrescente = !ordemCrescente;
    if (preco.textContent === 'Ordenar por Preço') {
        preco.textContent = 'Ordenar por Preço invertido';
    }
    else{
        preco.textContent = 'Ordenar por Preço';
    }
    exibirProdutos(produtos);
}

function buscarProduto() {
    const termo = searchInput.value.toLowerCase();
    const resultado = produtos.filter(p => p.title.toLowerCase().includes(termo));
    exibirProdutos(resultado);
}

searchInput.addEventListener("input", buscarProduto);

// Carregar produtos ao abrir a página
carregarProdutos();
