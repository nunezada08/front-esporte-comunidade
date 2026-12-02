const VARIANTES = {
    primario: 'bg-[#056839] hover:bg-[#04522d] text-white',
    secundario: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200',
    perigo: 'bg-red-600 hover:bg-red-700 text-white',
};

export default function Botao({ variante = 'primario', carregando = false, children, className = '', ...props }) {
    return (
        <button
            type="button"
            disabled={carregando || props.disabled}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTES[variante]} ${className}`}
            {...props}
        >
            {carregando ? 'Aguarde...' : children}
        </button>
    );
}
