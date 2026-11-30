// Frases do efeito de digitação, em cada idioma
const frases = {
    pt: [
        "Desenvolvedor back-end",
        "APIs em .NET e Python",
        "Produtos com IA: RAG e LLM",
        "Infraestrutura na AWS",
        "Jogos e robôs por diversão"
    ],
    en: [
        "Back-end developer",
        "APIs in .NET and Python",
        "AI products: RAG and LLMs",
        "Infrastructure on AWS",
        "Games and robots for fun"
    ]
};

const html = document.documentElement;
const element = document.getElementById("typewriter");
const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let timer = null;
const typingSpeed = 80;
const pauseBetween = 1600;

function idiomaAtual() {
    return html.getAttribute("data-lang") === "en" ? "en" : "pt";
}

function type() {
    const lista = frases[idiomaAtual()];
    const currentPhrase = lista[phraseIndex % lista.length];

    charIndex += isDeleting ? -1 : 1;
    element.textContent = currentPhrase.substring(0, charIndex);

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        timer = setTimeout(type, pauseBetween);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % lista.length;
        timer = setTimeout(type, 400);
    } else {
        timer = setTimeout(type, isDeleting ? typingSpeed / 2 : typingSpeed);
    }
}

function reiniciarDigitacao() {
    clearTimeout(timer);
    phraseIndex = 0;
    charIndex = 0;
    isDeleting = false;
    if (semAnimacao) {
        element.textContent = frases[idiomaAtual()][0];
    } else {
        type();
    }
}

// Salva a preferência sem quebrar se o navegador bloquear o localStorage
function salvar(chave, valor) {
    try { localStorage.setItem(chave, valor); } catch (e) {}
}

// Troca de tema (claro / escuro)
function toggleTheme() {
    const novo = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", novo);
    salvar("tema", novo);
}

// Troca de idioma (português / inglês)
function toggleLanguage() {
    const novo = idiomaAtual() === "pt" ? "en" : "pt";
    html.setAttribute("data-lang", novo);
    html.lang = novo === "pt" ? "pt-BR" : "en";
    salvar("idioma", novo);
    reiniciarDigitacao();
}

document.getElementById("botao-tema").addEventListener("click", toggleTheme);
document.getElementById("botao-idioma").addEventListener("click", toggleLanguage);

// Menu no celular
const menuBotao = document.querySelector(".menu-botao");
const menu = document.getElementById("menu");

menuBotao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    menuBotao.setAttribute("aria-expanded", String(aberto));
});

menu.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("aberto");
        menuBotao.setAttribute("aria-expanded", "false");
    });
});

// Copiar e-mail
const aviso = document.getElementById("aviso");
let avisoTimer = null;

function mostrarAviso(texto) {
    aviso.textContent = texto;
    aviso.hidden = false;
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => { aviso.hidden = true; }, 2200);
}

document.getElementById("copiar-email").addEventListener("click", (evento) => {
    const email = evento.currentTarget.dataset.email;
    const copiado = idiomaAtual() === "pt" ? "E-mail copiado" : "Email copied";
    if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => mostrarAviso(copiado), () => mostrarAviso(email));
    } else {
        mostrarAviso(email);
    }
});

// Marca no menu a seção que está na tela
const links = document.querySelectorAll(".menu nav a");

if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            links.forEach((link) => {
                link.classList.toggle("ativo", link.getAttribute("href") === "#" + entrada.target.id);
            });
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    document.querySelectorAll("main section[id]").forEach((secao) => observador.observe(secao));
}

document.getElementById("ano").textContent = new Date().getFullYear();
reiniciarDigitacao();
