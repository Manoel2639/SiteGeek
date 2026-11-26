// Quando passa o mouse num pôster, mostra a imagem do anime no fundo da página.
// A imagem fica no data-fundo="..." de cada pôster no index.html.

const fundo = document.getElementById('fundo-anime');
const posters = document.querySelectorAll('.poster');

posters.forEach(function (poster) {
    poster.addEventListener('mouseenter', function () {
        fundo.style.backgroundImage = 'url(' + poster.dataset.fundo + ')';
        fundo.classList.add('ativo');
    });

    poster.addEventListener('mouseleave', function () {
        fundo.classList.remove('ativo');
    });
});