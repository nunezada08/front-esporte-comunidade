const CORES = {
    verde: 'bg-emerald-50 text-emerald-700',
    vermelho: 'bg-red-50 text-red-700',
    amarelo: 'bg-amber-50 text-amber-700',
    azul: 'bg-blue-50 text-blue-700',
    cinza: 'bg-slate-100 text-slate-600',
};

export default function Badge({ cor = 'cinza', children }) {
    return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold ${CORES[cor]}`}>{children}</span>;
}
