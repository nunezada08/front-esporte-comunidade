// Tema claro / escuro do site.
// A escolha fica salva no navegador ('claro' ou 'escuro'). Sem escolha, segue o tema do sistema.
// O index.html aplica o tema antes da página aparecer, para não piscar branco.
const CHAVE = 'tema';
const EVENTO = 'tema-mudou';
const sistemaEscuro = window.matchMedia('(prefers-color-scheme: dark)');

function temaSalvo() {
    try {
        return localStorage.getItem(CHAVE);
    } catch {
        return null; // navegador bloqueou o localStorage
    }
}

function aplicar(tema) {
    document.documentElement.classList.toggle('dark', tema === 'escuro');
    window.dispatchEvent(new Event(EVENTO));
}

export function temaAtual() {
    return document.documentElement.classList.contains('dark') ? 'escuro' : 'claro';
}

export function definirTema(tema) {
    try {
        localStorage.setItem(CHAVE, tema);
    } catch {
        // sem localStorage o tema vale só até fechar a página
    }
    aplicar(tema);
}

export function alternarTema() {
    const novo = temaAtual() === 'escuro' ? 'claro' : 'escuro';
    definirTema(novo);
    return novo;
}

// Avisa quando o tema muda (pelo botão ou pelo sistema, se a pessoa ainda não escolheu)
export function ouvirTema(callback) {
    const aoMudarSistema = () => {
        if (!temaSalvo()) aplicar(sistemaEscuro.matches ? 'escuro' : 'claro');
    };
    window.addEventListener(EVENTO, callback);
    sistemaEscuro.addEventListener('change', aoMudarSistema);
    return () => {
        window.removeEventListener(EVENTO, callback);
        sistemaEscuro.removeEventListener('change', aoMudarSistema);
    };
}
