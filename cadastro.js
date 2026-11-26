// Cadastro: confere os campos e guarda o usuário no navegador (localStorage).
// Obs.: a senha NÃO é guardada. Num site de verdade, isso seria feito por um servidor.

const form = document.getElementById('form');

form.addEventListener('submit', function (evento) {
    evento.preventDefault(); // não deixa a página recarregar

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const senha = document.getElementById('senha').value;
    const senha2 = document.getElementById('senha2').value;

    limparErros();
    document.getElementById('ok').hidden = true;

    // confere cada campo
    let tudoCerto = true;

    if (nome.length < 2) {
        mostrarErro('nome', 'Digite seu nome.');
        tudoCerto = false;
    }
    if (!email.includes('@') || !email.includes('.')) {
        mostrarErro('email', 'Digite um e-mail válido.');
        tudoCerto = false;
    }
    if (senha.length < 6) {
        mostrarErro('senha', 'A senha precisa ter pelo menos 6 caracteres.');
        tudoCerto = false;
    }
    if (senha2 !== senha) {
        mostrarErro('senha2', 'As senhas não são iguais.');
        tudoCerto = false;
    }

    if (!tudoCerto) {
        return;
    }

    // pega a lista de usuários que já está guardada (ou uma lista vazia)
    const usuarios = JSON.parse(localStorage.getItem('chibi-usuarios')) || [];

    // confere se o e-mail já foi usado
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email === email) {
            mostrarErro('email', 'Esse e-mail já está cadastrado.');
            return;
        }
    }

    // guarda o novo usuário
    usuarios.push({ nome: nome, email: email });
    localStorage.setItem('chibi-usuarios', JSON.stringify(usuarios));

    // mostra a mensagem de sucesso e limpa o formulário
    const primeiroNome = nome.split(' ')[0];
    const ok = document.getElementById('ok');
    ok.textContent = 'Cadastro feito! Bem-vindo à ChibiKitchen, ' + primeiroNome + '. Itadakimasu!';
    ok.hidden = false;
    form.reset();
});

function mostrarErro(campo, mensagem) {
    document.getElementById('erro-' + campo).textContent = mensagem;
    document.getElementById(campo).classList.add('invalido');
}

function limparErros() {
    const campos = ['nome', 'email', 'senha', 'senha2'];
    for (let i = 0; i < campos.length; i++) {
        document.getElementById('erro-' + campos[i]).textContent = '';
        document.getElementById(campos[i]).classList.remove('invalido');
    }
}