export function Carregando({ texto = 'Carregando dados...' }) {
    return <p className="text-sm text-slate-500 py-10 text-center animate-pulse">{texto}</p>;
}

export function MensagemErro({ mensagem }) {
    return <p className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl p-4">{mensagem}</p>;
}

export function Vazio({ texto }) {
    return <p className="text-sm text-slate-500 bg-white border border-dashed border-slate-200 rounded-2xl p-8 text-center">{texto}</p>;
}
