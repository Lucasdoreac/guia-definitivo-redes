// Carrega o conteúdo dividido para manter cada página HTML abaixo do limite.
(async function carregarGuia() {
    const conteudo = document.getElementById('conteudo');
    const partes = [
        'assets/conteudo-01.html',
        'assets/conteudo-02.html',
        'assets/conteudo-03.html',
        'assets/conteudo-04.html'
    ];

    try {
        const respostas = await Promise.all(partes.map((arquivo) => fetch(arquivo)));
        if (respostas.some((resposta) => !resposta.ok)) throw new Error('Falha ao carregar o guia.');
        const trechos = await Promise.all(respostas.map((resposta) => resposta.text()));
        conteudo.innerHTML = trechos.join('\n');
        conteudo.setAttribute('aria-busy', 'false');
    } catch (erro) {
        conteudo.setAttribute('aria-busy', 'false');
        conteudo.textContent = 'Não foi possível carregar o guia. Atualize a página ou tente novamente mais tarde.';
        return;
    }

    document.querySelector('nav').addEventListener('click', (evento) => {
        const link = evento.target.closest('a[href^="#"]');
        if (!link) return;
        const destino = document.querySelector(link.getAttribute('href'));
        if (!destino) return;
        evento.preventDefault();
        destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
})();
