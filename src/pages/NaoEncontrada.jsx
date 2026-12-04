import { Link } from 'react-router-dom';
import { getUsuarioLogado, rotaInicial } from '../services/authService';

// Página 404: endereço que não existe
export default function NaoEncontrada() {
    const usuario = getUsuarioLogado();
    const destino = usuario ? rotaInicial(usuario) : '/';

    return (
        <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-50 p-6 text-center">
            <p className="text-6xl font-bold text-emerald-600">404</p>
            <h1 className="text-2xl font-bold text-slate-900">Página não encontrada</h1>
            <p className="text-sm text-slate-500 max-w-sm">O endereço que você acessou não existe ou foi movido.</p>
            <Link to={destino} className="inline-block px-4 py-3 rounded-xl bg-[#056839] hover:bg-[#04522d] text-white text-sm font-semibold">
                {usuario ? 'Voltar para o início' : 'Ir para a página inicial'}
            </Link>
        </main>
    );
}
