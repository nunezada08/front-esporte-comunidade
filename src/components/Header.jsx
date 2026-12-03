import { NavLink, useNavigate } from 'react-router-dom';
import { FaTableTennisPaddleBall } from 'react-icons/fa6';
import { FiLogOut, FiUser } from 'react-icons/fi';
import { getUsuarioLogado, sair } from '../services/authService';
import Notificacoes from './Notificacoes';

// Links de navegação de cada tipo de usuário
const LINKS = {
    PARTICIPANTE: [
        { para: '/atleta/atividades', texto: 'Minhas Atividades' },
        { para: '/atleta/quadra', texto: 'Minha Partida' },
        { para: '/atleta/espacos', texto: 'Espaços' },
        { para: '/atleta/comunidades', texto: 'Comunidade' },
        { para: '/atleta/perfil', texto: 'Perfil' },
    ],
    ORGANIZADOR: [
        { para: '/organizador/esportes', texto: 'Esportes' },
        { para: '/organizador/eventos', texto: 'Eventos' },
        { para: '/organizador/espacos', texto: 'Espaços' },
        { para: '/organizador/participantes', texto: 'Participantes' },
        { para: '/organizador/perfil', texto: 'Perfil' },
    ],
};

export default function Header() {
    const navigate = useNavigate();
    const usuario = getUsuarioLogado();
    const organizador = usuario?.papel === 'ORGANIZADOR';

    function handleSair() {
        sair();
        navigate('/');
    }

    return (
        <header className="w-full min-h-20 bg-white border-b border-slate-100 px-6 flex flex-wrap items-center justify-between gap-3">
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
                        {organizador ? 'PORTAL ORGANIZADOR' : 'PORTAL ATLETA'}
                    </span>
                </div>
            </div>

            {/* Meio: navegação entre as páginas */}
            {usuario && (
                <nav className="flex flex-wrap gap-1 text-sm">
                    {LINKS[usuario.papel]?.map((link) => (
                        <NavLink
                            key={link.para}
                            to={link.para}
                            className={({ isActive }) => `px-3 py-1.5 rounded-lg font-medium ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:text-slate-900'}`}>
                            {link.texto}
                        </NavLink>
                    ))}
                </nav>
            )}

            {/* Direita: Perfil do Usuário logado */}
            {usuario && (
                <div className="flex items-center gap-3">
                    <Notificacoes />

                    {/* Avatar */}
                    {usuario.fotoUrl ? (
                        <img src={usuario.fotoUrl} alt={usuario.nome} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center text-white">
                            <FiUser className="w-5 h-5" />
                        </div>
                    )}

                    {/* Informações do Usuário */}
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-slate-800 leading-tight">
                            {usuario.nome}
                        </span>
                        <span className="text-xs font-medium text-emerald-600">
                            {organizador ? 'Organizador' : `Atleta / ${usuario.vinculo === 'MENSALISTA' ? 'Mensalista' : 'Avulso'}`}
                        </span>
                    </div>
                    <button type="button" onClick={handleSair} title="Sair" aria-label="Sair" className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 cursor-pointer">
                        <FiLogOut className="w-4 h-4" />
                    </button>
                </div>
            )}
        </header>
    );
}
