import { FaVolleyball, FaInstagram} from 'react-icons/fa6';
import { FiMail, FiMapPin } from 'react-icons/fi';

export function Footer() {
    return (
        <footer className="w-full bg-white border-t border-slate-100 px-6 py-8 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Esquerda: Marca e Descrição */}
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-900">
                        <FaVolleyball className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-base font-bold text-slate-900 leading-tight">
                            ArenaPulse
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                            PORTAL ATLETA
                        </span>
                    </div>
                </div>

                {/* Centro: Links Rápidos */}
                <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-slate-500">
                    <a href="#" className="hover:text-emerald-600 transition-colors">
                        Minhas Partidas
                    </a>
                    <a href="#" className="hover:text-emerald-600 transition-colors">
                        Reservar Quadra
                    </a>
                    <a href="#" className="hover:text-emerald-600 transition-colors">
                        Planos & Mensalidades
                    </a>
                    <a href="#" className="hover:text-emerald-600 transition-colors">
                        Suporte
                    </a>
                </nav>

                {/* Direita: Contato e Redes Sociais */}
                <div className="flex items-center gap-3">
                    <a
                        href="#"
                        aria-label="Instagram"
                        className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-emerald-500/15 text-slate-600 hover:text-emerald-600 flex items-center justify-center transition-colors">
                        <FaInstagram className="w-4 h-4" />
                    </a>
                    <a
                        href="#"
                        aria-label="WhatsApp"
                        className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-emerald-500/15 text-slate-600 hover:text-emerald-600 flex items-center justify-center transition-colors">
                        <FaWhatsapp className="w-4 h-4" />
                    </a>
                    <a
                        href="#"
                        aria-label="E-mail"
                        className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-emerald-500/15 text-slate-600 hover:text-emerald-600 flex items-center justify-center transition-colors">
                        <FiMail className="w-4 h-4" />
                    </a>
                </div>
            </div>

            {/* Linha Inferior: Copyright e Localização */}
            <div className="max-w-7xl mx-auto mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
                <p>© {new Date().getFullYear()} ArenaPulse. Todos os direitos reservados.</p>
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                        <FiMapPin className="w-3.5 h-3.5 text-emerald-600" />
                        Complexo Esportivo ArenaPulse
                    </span>
                    <span>•</span>
                    <a href="#" className="hover:text-slate-600 transition-colors">
                        Termos de Uso
                    </a>
                    <a href="#" className="hover:text-slate-600 transition-colors">
                        Privacidade
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
