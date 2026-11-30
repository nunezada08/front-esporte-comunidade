import { FaTableTennisPaddleBall } from 'react-icons/fa6';
import { FiSearch, FiUser } from 'react-icons/fi';

export function Header() {
    return (
        <header className="w-full h-20 bg-white border-b border-slate-100 px-6 flex items-center justify-between">
            {/* Esquerda: Logo e Título */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-900">
                    <FaTableTennisPaddleBall className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                    <span className="text-lg font-bold text-slate-900 leading-tight">
                        ArenaPulse
                    </span>
                    <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">
                        PORTAL ATLETA
                    </span>
                </div>
            </div>
            <div className="flex-1 max-w-2xl mx-8">
                <div className="relative flex items-center w-full h-11 rounded-xl bg-slate-100 px-4 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
                    <FiSearch className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                    <input
                        type="text"
                        placeholder="Buscar partidas, quadras ou amigos..."
                        className="w-full bg-transparent text-sm text-slate-700 placeholder-slate-400 focus:outline-none"
                    />
                </div>
            </div>

            {/* Direita: Perfil do Usuário(trocar após back finalizado) */}
            <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center text-white">
                    <FiUser className="w-5 h-5" />
                </div>

                {/* Informações do Usuário (trocar após back finalizado)*/}
                <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-800 leading-tight">
                 Rodrigo Silva
                    </span>
                    <span className="text-xs font-medium text-emerald-600">
                        Atleta / Mensalista
                    </span>
                </div>
            </div>
        </header>
    );
}
