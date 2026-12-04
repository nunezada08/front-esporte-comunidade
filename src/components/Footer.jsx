import { Link } from 'react-router-dom';
import { FaVolleyball } from 'react-icons/fa6';
import { FiMapPin } from 'react-icons/fi';
import { getUsuarioLogado } from '../services/authService';

// Atalhos do rodapé de cada tipo de usuário (quem não entrou não vê atalhos)
const LINKS = {
    PARTICIPANTE: [
        { para: '/atleta/atividades', texto: 'Minhas Atividades' },
        { para: '/atleta/espacos', texto: 'Reservar Quadra' },
        { para: '/atleta/comunidades', texto: 'Comunidade' },
        { para: '/atleta/perfil', texto: 'Meu Perfil' },
    ],
    ORGANIZADOR: [
        { para: '/organizador/eventos', texto: 'Meus Eventos' },
        { para: '/organizador/espacos', texto: 'Espaços' },
        { para: '/organizador/participantes', texto: 'Participantes' },
        { para: '/organizador/perfil', texto: 'Meu Perfil' },
    ],
};

export default function Footer() {
    const usuario = getUsuarioLogado();
    const links = LINKS[usuario?.papel] || [];
    const subtitulo = usuario?.papel === 'ORGANIZADOR' ? 'PORTAL ORGANIZADOR' : usuario ? 'PORTAL ATLETA' : 'ESPORTE E COMUNIDADE';

    return (
        <footer className="w-full bg-white border-t border-slate-100 px-6 py-8 mt-auto">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Esquerda: Marca */}
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-900">
                        <FaVolleyball className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-base font-bold text-slate-900 leading-tight">
                            ArenaPulse
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                            {subtitulo}
                        </span>
                    </div>
                </div>

                {/* Centro: Links Rápidos (levam para as telas de verdade) */}
                {links.length > 0 && (
                    <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-slate-500">
                        {links.map((link) => (
                            <Link key={link.para} to={link.para} className="inline-flex items-center min-h-11 hover:text-emerald-600 transition-colors">
                                {link.texto}
                            </Link>
                        ))}
                    </nav>
                )}

                {/* Direita: Cidade */}
                <span className="flex items-center gap-1.5 text-sm text-slate-500">
                    <FiMapPin className="w-4 h-4 text-emerald-600" />
                    Valinhos, SP
                </span>
            </div>

            {/* Linha Inferior: Copyright e projeto */}
            <div className="max-w-6xl mx-auto mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 text-center">
                <p>© {new Date().getFullYear()} ArenaPulse. Todos os direitos reservados.</p>
                <p>Projeto do Desafio Tech 2026, SENAI Valinhos</p>
            </div>
        </footer>
    );
}
