const cardContainer = document.querySelector(".card-container");
const inputBusca = document.querySelector("#input-busca");
let dados = [];

async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados); // Exibe todos os cards inicialmente
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        cardContainer.innerHTML = "<p>Erro ao carregar informações. Tente novamente mais tarde.</p>";
    }
}

function iniciarBusca() {
    const termoBusca = inputBusca.value.toLowerCase();
    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(items) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores

    if (items.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum resultado encontrado para a sua busca.</p>";
        return;
    }

    for (const item of items) {
        const article = document.createElement("article");
        article.innerHTML = `
            <h2>${item.nome}</h2>
            <p><strong>Ano de criação:</strong> ${item.ano}</p>
            <p>${item.descricao}</p>
            <a href="${item.link}" target="_blank">Saiba Mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Carrega os dados assim que a página é aberta
window.onload = carregarDados;