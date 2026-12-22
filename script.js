document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    const raiz = document.documentElement;

    // Ano no rodapé
    const ano = document.getElementById('ano');
    if (ano) ano.textContent = new Date().getFullYear();

    // Fim da abertura: libera a rolagem e remove a camada
    const abertura = document.querySelector('.abertura');
    if (raiz.classList.contains('tem-abertura') && abertura) {
        abertura.addEventListener('animationend', e => {
            if (e.target === abertura) raiz.classList.add('abertura-fim');
        });
    }

    // Divide títulos em palavras para o efeito de máscara
    const dividir = (el) => {
        const palavras = el.textContent.trim().split(/\s+/);
        el.setAttribute('aria-label', el.textContent.trim());
        el.innerHTML = palavras
            .map((p, i) => `<span class="palavra" aria-hidden="true"><span style="--i:${i}">${p}</span></span>`)
            .join(' ');
        el.classList.add('dividido');
    };
    document.querySelectorAll('.hero__titulo, .secao h2, .cta h2').forEach(dividir);

    // Topo, barra de progresso, botão flutuante e parallax da foto
    const topo = document.getElementById('topo');
    const whats = document.querySelector('.whats-flutuante');
    const foto = document.querySelector('.hero__foto');
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let agendado = false;
    const aoRolar = () => {
        agendado = false;
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        topo.classList.toggle('rolou', y > 10);
        whats.classList.toggle('mostrar', y > 450);
        raiz.style.setProperty('--progresso', max > 0 ? (y / max).toFixed(4) : 0);
        if (foto && !reduzir && y < window.innerHeight) foto.style.translate = `0 ${y * 0.12}px`;
    };
    window.addEventListener('scroll', () => {
        if (!agendado) { agendado = true; requestAnimationFrame(aoRolar); }
    }, { passive: true });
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

    // Revelar ao rolar: [seletor, efeito, escalonar entre irmãos]
    const regras = [
        ['.cabecalho > :not(h2)', 'sobe', true],
        ['.sobre__titulo > :not(h2)', 'esquerda', true],
        ['.sobre__texto > p', 'sobe', true],
        ['.destaques li', 'zoom', true],
        ['.cards .card', 'card', true],
        ['.passos li', 'sobe', true],
        ['.faq details', 'direita', true],
        ['.local__info', 'esquerda', false],
        ['.local__mapa', 'direita', false],
        ['.cta__inner > :not(h2)', 'sobe', true],
        ['.rodape__inner > *', 'sobe', true],
    ];
    const alvos = [];
    regras.forEach(([sel, efeito, escalonar]) => {
        document.querySelectorAll(sel).forEach(el => {
            el.classList.add('revelar');
            el.dataset.efeito = efeito;
            if (escalonar) {
                const irmaos = [...el.parentElement.children].filter(c => c.matches(sel));
                el.style.setProperty('--i', irmaos.indexOf(el));
            }
            alvos.push(el);
        });
    });
    document.querySelectorAll('.secao h2, .cta h2').forEach(h => { h.classList.add('titulo-anim'); alvos.push(h); });
    const passos = document.querySelector('.passos');
    if (passos) alvos.push(passos);

    if ('IntersectionObserver' in window && !reduzir) {
        const obs = new IntersectionObserver(entradas => {
            entradas.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visivel');
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
        alvos.forEach(el => obs.observe(el));
    } else {
        alvos.forEach(el => el.classList.add('visivel'));
    }
});
