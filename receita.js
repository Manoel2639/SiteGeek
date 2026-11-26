// ===== 1. DESCOBRIR QUAL RECEITA ABRIR =====
// O endereço é tipo "receita.html?id=naruto", então pegamos o "naruto"
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

// procura no dados.js a receita com esse id
let receita = null;
for (let i = 0; i < RECEITAS.length; i++) {
    if (RECEITAS[i].id === id) {
        receita = RECEITAS[i];
    }
}

let paginaAtual = 0;

if (receita === null) {
    document.getElementById('app').innerHTML =
        '<h1>Receita não encontrada</h1>' +
        '<p class="sub">Essa receita não existe. Volte e escolha outra.</p>' +
        '<a class="voltar" href="index.html">← Voltar para o início</a>';
} else {
    preencherReceita();
    mostrarPagina(0);
}


// ===== 2. COLOCAR OS DADOS DA RECEITA NA PÁGINA =====
function preencherReceita() {
    document.title = receita.titulo + ' - ChibiKitchen';

    // cor do anime (usada no CSS como var(--cor))
    document.documentElement.style.setProperty('--cor', receita.cor);

    // textos
    document.getElementById('anime').textContent = receita.anime;
    document.getElementById('titulo').textContent = receita.titulo;
    document.getElementById('sub').textContent = receita.sub;
    document.getElementById('intro').textContent = receita.intro;
    document.getElementById('dica').textContent = 'Dica: ' + receita.dica;

    // foto do prato, emoji e logo do anime
    document.getElementById('emoji').textContent = receita.emoji;
    document.getElementById('foto').src = receita.prato;
    document.getElementById('foto').alt = receita.titulo;
    document.getElementById('logo-anime').src = receita.logo;
    document.getElementById('logo-anime').alt = 'Logo de ' + receita.anime;

    // caixinhas de informação
    document.getElementById('info').innerHTML = `
        <div><strong>${receita.tempo}</strong>Tempo total</div>
        <div><strong>${receita.porcoes}</strong>${receita.unidade}</div>
        <div><strong>${receita.dificuldade}</strong>Dificuldade</div>
    `;

    document.getElementById('ficha').innerHTML = `
        <div><strong>${receita.anime}</strong>Anime</div>
        <div><strong>${receita.episodio}</strong>Onde aparece</div>
        <div><strong>${receita.categoria}</strong>Categoria</div>
    `;

    // utensílios
    let htmlUtensilios = '';
    for (let i = 0; i < receita.utensilios.length; i++) {
        htmlUtensilios += '<li>' + receita.utensilios[i] + '</li>';
    }
    document.getElementById('utensilios').innerHTML = htmlUtensilios;

    // ingredientes (cada um com uma caixinha para marcar)
    let htmlIngredientes = '';
    for (let i = 0; i < receita.ingredientes.length; i++) {
        const grupo = receita.ingredientes[i];
        if (grupo.grupo) {
            htmlIngredientes += '<h3>' + grupo.grupo + '</h3>';
        }
        for (let j = 0; j < grupo.itens.length; j++) {
            htmlIngredientes += `
                <label class="ing">
                    <input type="checkbox">
                    <span>${grupo.itens[j]}</span>
                </label>
            `;
        }
    }
    document.getElementById('ingredientes').innerHTML = htmlIngredientes;

    // passo a passo
    let htmlPassos = '';
    for (let i = 0; i < receita.passos.length; i++) {
        const passo = receita.passos[i];
        htmlPassos += `
            <li>
                <span class="num">Passo ${i + 1}</span>
                <h3>${passo.titulo}</h3>
                <p>${passo.texto}</p>
            </li>
        `;
    }
    document.getElementById('passos').innerHTML = htmlPassos;
}


// ===== 3. TROCAR DE PÁGINA (0 = visão geral, 1 = ingredientes, 2 = preparo) =====
function mostrarPagina(numero) {
    if (numero < 0 || numero > 2) {
        return;
    }
    paginaAtual = numero;

    // mostra só a página escolhida e marca a aba dela
    for (let i = 0; i < 3; i++) {
        document.getElementById('pagina-' + i).hidden = (i !== numero);
        document.getElementById('aba-' + i).classList.toggle('ativa', i === numero);
    }

    // desliga o "Anterior" na primeira página e o "Próxima" na última
    document.getElementById('anterior').disabled = (numero === 0);
    document.getElementById('proxima').disabled = (numero === 2);

    // se a pessoa estiver lá embaixo, sobe a tela até as abas
    const abas = document.querySelector('.abas');
    if (abas.getBoundingClientRect().top < 0) {
        abas.scrollIntoView({ behavior: 'smooth' });
    }
}