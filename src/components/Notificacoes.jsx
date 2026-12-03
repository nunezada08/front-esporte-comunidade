import { useEffect, useState } from 'react';
import { FiBell } from 'react-icons/fi';
import { listarNotificacoes, marcarNotificacoesLidas } from '../services/esporteService';
import { formatarData, formatarHora } from '../utils/formatar';

// Sino do cabeçalho: mostra quantas notificações não lidas existem e abre a lista
export default function Notificacoes() {
    const [aberto, setAberto] = useState(false);
    const [lista, setLista] = useState([]);
    const [naoLidas, setNaoLidas] = useState(0);
    const [erro, setErro] = useState('');
    const [versao, setVersao] = useState(0); // muda para buscar de novo

    // Busca ao abrir a página, quando "versao" muda e a cada 1 minuto
    useEffect(() => {
        async function carregar() {
            try {
                const resposta = await listarNotificacoes();
                setLista(resposta.data);
                setNaoLidas(resposta.naoLidas);
                setErro('');
            } catch (err) {
                setErro(err.message);
            }
        }
        carregar();
        const intervalo = setInterval(carregar, 60000);
        return () => clearInterval(intervalo);
    }, [versao]);

    async function marcarTodas() {
        try {
            await marcarNotificacoesLidas();
            setVersao((v) => v + 1);
        } catch (err) {
            setErro(err.message);
        }
    }

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => { if (!aberto) setVersao((v) => v + 1); setAberto(!aberto); }}
                aria-label={`Notificações (${naoLidas} não lidas)`}
                className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
                <FiBell className="w-5 h-5" />
                {naoLidas > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                        {naoLidas > 9 ? '9+' : naoLidas}
                    </span>
                )}
            </button>

            {aberto && (
                <div className="fixed left-2 right-2 top-24 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                        <span className="text-sm font-bold text-slate-900">Notificações</span>
                        {naoLidas > 0 && (
                            <button type="button" onClick={marcarTodas} className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer">
                                Marcar todas como lidas
                            </button>
                        )}
                    </div>
                    <ul className="max-h-96 overflow-y-auto divide-y divide-slate-100">
                        {erro && <li className="px-4 py-3 text-xs text-red-700">{erro}</li>}
                        {!erro && lista.length === 0 && <li className="px-4 py-6 text-center text-xs text-slate-500">Nenhuma notificação por enquanto.</li>}
                        {lista.map((n) => (
                            <li key={n.id} className={`px-4 py-3 ${n.lidaEm ? '' : 'bg-emerald-50/60'}`}>
                                <p className="text-sm font-semibold text-slate-800">{n.titulo}</p>
                                <p className="text-xs text-slate-600 mt-0.5">{n.mensagem}</p>
                                <p className="text-[11px] text-slate-400 mt-1">
                                    {formatarData(n.criadoEm, { day: '2-digit', month: 'short' })} às {formatarHora(n.criadoEm)}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
