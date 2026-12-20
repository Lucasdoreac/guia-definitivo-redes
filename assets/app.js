// Rolagem suave para os atalhos internos da página.
document.querySelectorAll('nav a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (evento) => {
        const destino = document.querySelector(link.getAttribute('href'));
        if (!destino) return;
        evento.preventDefault();
        destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
