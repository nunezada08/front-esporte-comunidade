import { useState } from 'react';
import { FaTableTennisPaddleBall } from 'react-icons/fa6';
import { FiGrid, FiMapPin, FiCalendar, FiUsers, FiSettings, FiUser } from 'react-icons/fi';

const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FiGrid },
    { id: 'spaces', label: 'Espaços e Quadras', icon: FiMapPin },
    { id: 'events', label: 'Eventos e Partidas', icon: FiCalendar },
    { id: 'community', label: 'Comunidade', icon: FiUsers },
    { id: 'settings', label: 'Configurações', icon: FiSettings },
];

export function Sidebar() {
    const [activeItem, setActiveItem] = useState('dashboard');

    return (
        <aside className="w-64 h-screen bg-white border-r border-slate-100 flex flex-col fixed left-0 top-0 z-10">
            {/* Topo: Logo e Título (Mesma estrutura do Header) */}
            <div className="px-6 py-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white">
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

            {/* Meio: Menu de Navegação */}
            <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = activeItem === item.id;
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveItem(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                                isActive
                                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 font-medium'
                            }`}>
                            <Icon className="w-5 h-5 shrink-0" />
                            <span className="text-sm">{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            {/* Rodapé: Perfil do Usuário (Mesma estrutura do Header) */}
            <div className="p-4 border-t border-slate-100">
                <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-all">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center text-white shrink-0">
                        <FiUser className="w-5 h-5" />
                    </div>

                    {/* Informações do Usuário */}
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-slate-800 leading-tight">
                            Rodrigo Silva
                        </span>
                        <span className="text-xs font-medium text-emerald-600">
                            Atleta / Mensalista
                        </span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
