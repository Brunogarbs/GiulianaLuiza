document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    // Ano no rodapé
    const ano = document.getElementById('ano');
    if (ano) ano.textContent = new Date().getFullYear();

    // Sombra no topo ao rolar
    const topo = document.getElementById('topo');
    const whats = document.querySelector('.whats-flutuante');
    const aoRolar = () => {
        topo.classList.toggle('rolou', window.scrollY > 10);
        whats.classList.toggle('mostrar', window.scrollY > 450);
    };
    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();

    // Menu mobile
    const botao = document.querySelector('.menu-btn');
    const menu = document.getElementById('menu');
    const fecharMenu = () => {
        menu.classList.remove('aberto');
        botao.setAttribute('aria-expanded', 'false');
        botao.setAttribute('aria-label', 'Abrir menu');
    };
    botao.addEventListener('click', () => {
        const aberto = menu.classList.toggle('aberto');
        botao.setAttribute('aria-expanded', String(aberto));
        botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));

    // Revelar seções ao rolar
    const alvos = document.querySelectorAll('.cabecalho, .sobre > *, .card, .passos li, .faq, .cta__inner');
    alvos.forEach(el => el.classList.add('revelar'));
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(entradas => {
            entradas.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visivel');
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 });
        alvos.forEach(el => obs.observe(el));
    } else {
        alvos.forEach(el => el.classList.add('visivel'));
    }
});
