import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaTableTennisPaddleBall } from 'react-icons/fa6';
import { FiLogOut, FiUser } from 'react-icons/fi';
import { getUsuarioLogado, rotaInicial, sair } from '../services/authService';
import Notificacoes from './Notificacoes';
import BotaoTema from './BotaoTema';

// Links de navegação de cada tipo de usuário
const LINKS = {
    PARTICIPANTE: [
        { para: '/atleta/atividades', texto: 'Minhas Atividades' },
        { para: '/atleta/explorar', texto: 'Explorar' },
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
        <header className="w-full bg-white border-b border-slate-100">
            {/* Celular, tablet e notebook pequeno: logo + perfil na 1ª linha e o menu (rolando de lado) na 2ª.
                Tela grande (a partir de 1280px): tudo numa linha. */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-20 py-3 flex flex-wrap xl:flex-nowrap items-center justify-between gap-x-4 gap-y-2">
                {/* Esquerda: Logo e Título (leva para a tela inicial do usuário) */}
                <Link to={usuario ? rotaInicial(usuario) : '/'} className="flex items-center gap-3 shrink-0 min-h-11">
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
                </Link>

                {/* Meio: navegação entre as páginas */}
                {usuario && (
                    <nav className="order-last xl:order-none w-full xl:w-auto -mx-1 px-1 overflow-x-auto [scrollbar-width:none]">
                        <div className="flex gap-1 text-sm whitespace-nowrap">
                            {LINKS[usuario.papel]?.map((link) => (
                                <NavLink
                                    key={link.para}
                                    to={link.para}
                                    className={({ isActive }) => `inline-flex items-center min-h-11 px-3 rounded-lg font-medium transition-colors ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}>
                                    {link.texto}
                                </NavLink>
                            ))}
                        </div>
                    </nav>
                )}

                {/* Direita: Perfil do Usuário logado */}
                {usuario && (
                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <BotaoTema className="text-slate-500 hover:bg-slate-100 hover:text-slate-900" />
                        <Notificacoes />

                        {/* Avatar */}
                        {usuario.fotoUrl ? (
                            <img src={usuario.fotoUrl} alt={usuario.nome} className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center text-white">
                                <FiUser className="w-5 h-5" />
                            </div>
                        )}

                        {/* Informações do Usuário (no celular fica só o avatar) */}
                        <div className="hidden sm:flex flex-col">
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
            </div>
        </header>
    );
}
