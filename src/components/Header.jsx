import { FaTableTennisPaddleBall } from 'react-icons/fa6';
import { FiUser } from 'react-icons/fi';

export default function Header() {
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
