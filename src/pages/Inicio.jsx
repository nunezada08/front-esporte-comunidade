import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTableTennisPaddleBall } from 'react-icons/fa6';
import { MapPin } from 'lucide-react';

import VideoFundo from '../components/VideoFundo';
import BotaoTema from '../components/BotaoTema';
import Footer from '../components/Footer';
import { Carregando, MensagemErro, Vazio } from '../components/ui/Estados';
import { listarCategorias, listarEventos, resumoEventos } from '../services/esporteService';
import { getUsuarioLogado, rotaInicial } from '../services/authService';
import { getToken } from '../services/api';
import { formatarDinheiro, formatarHora } from '../utils/formatar';

const PASSOS = [
    { titulo: 'Encontre a partida', texto: 'Veja os jogos perto de você por esporte, dia, nível e bairro, com as vagas que ainda restam.' },
    { titulo: 'Garanta sua vaga', texto: 'Inscreva-se em um clique. Lotou? Entre na fila de espera e assuma a vaga quando alguém desistir.' },
    { titulo: 'Jogue e avalie', texto: 'O organizador confirma sua presença na quadra e, depois do jogo, você avalia a partida.' },
];

// Próximas partidas ativas, da mais perto para a mais longe, 6 de cada vez
const FILTRO_PARTIDAS = { periodo: 'futuros', status: 'ATIVO', ordenar: 'data', limit: 6 };

// Página inicial pública: vídeo de fundo, números e partidas reais vindos da API
export default function Inicio() {
    const usuario = getToken() ? getUsuarioLogado() : null;
    const painel = usuario ? rotaInicial(usuario) : '/entrar';

    const [resumo, setResumo] = useState(null);
    const [partidas, setPartidas] = useState([]);
    const [totalPartidas, setTotalPartidas] = useState(0);
    const [pagina, setPagina] = useState(1);
    const [modalidades, setModalidades] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [carregandoMais, setCarregandoMais] = useState(false);
    const [erro, setErro] = useState('');
    const [erroMais, setErroMais] = useState('');

    useEffect(() => {
        resumoEventos().then((resposta) => setResumo(resposta.data)).catch(() => setResumo(null));
        listarCategorias().then((resposta) => setModalidades(resposta.data.filter((m) => m.ativo !== false))).catch(() => setModalidades([]));
        listarEventos({ ...FILTRO_PARTIDAS, page: 1 })
            .then((resposta) => {
                setPartidas(resposta.data);
                setTotalPartidas(resposta.total);
            })
            .catch((err) => setErro(err.message))
            .finally(() => setCarregando(false));
    }, []);

    // Mostra mais partidas sem precisar entrar na conta (a lista da API é pública)
    function verMaisPartidas() {
        setCarregandoMais(true);
        setErroMais('');
        listarEventos({ ...FILTRO_PARTIDAS, page: pagina + 1 })
            .then((resposta) => {
                // Junta sem repetir: se alguém criar uma partida no meio, a ordem das páginas anda
                setPartidas((atuais) => [...atuais, ...resposta.data.filter((nova) => !atuais.some((p) => p.id === nova.id))]);
                setTotalPartidas(resposta.total);
                setPagina(pagina + 1);
            })
            .catch((err) => setErroMais(err.message))
            .finally(() => setCarregandoMais(false));
    }

    // Atleta logado vai para o detalhe da partida; quem não entrou vai para o login
    const linkPartida = (id) => (usuario?.papel === 'PARTICIPANTE' ? `/atleta/quadra?evento=${id}` : painel);

    return (
        <div className="min-h-screen flex flex-col bg-[#F6F9F8] text-slate-800 font-sans">
            {/* TOPO COM VÍDEO */}
            <section className="relative min-h-[100svh] flex flex-col text-white overflow-hidden">
                <VideoFundo />
                <div className="absolute inset-0 bg-gradient-to-r from-[#081A33]/90 via-[#081A33]/55 to-[#081A33]/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081A33]/80 via-transparent to-[#081A33]/50" />

                <header className="relative z-10 max-w-6xl w-full mx-auto px-6 py-5 flex items-center justify-between gap-4">
                    <Link to="/" className="flex items-center gap-2.5 min-h-11">
                        <span className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-900">
                            <FaTableTennisPaddleBall className="w-5 h-5" />
                        </span>
                        <span className="font-display text-2xl font-bold tracking-wide">ArenaPulse</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/75">
                        <a href="#partidas" className="py-3 hover:text-white">Partidas</a>
                        <a href="#como-funciona" className="py-3 hover:text-white">Como funciona</a>
                        <a href="#modalidades" className="py-3 hover:text-white">Modalidades</a>
                    </nav>

                    <div className="flex items-center gap-2">
                        <BotaoTema className="text-white hover:bg-white/10" />
                        {usuario ? (
                            <Link to={painel} className="inline-flex items-center min-h-11 px-4 rounded-xl text-sm font-semibold bg-white text-slate-900 hover:bg-emerald-50">
                                Abrir meu painel
                            </Link>
                        ) : (
                            <>
                                <Link to="/entrar" className="inline-flex items-center min-h-11 px-4 rounded-xl text-sm font-semibold hover:bg-white/10">Entrar</Link>
                                <Link to="/entrar?modo=criar" className="hidden sm:inline-flex items-center min-h-11 px-4 rounded-xl text-sm font-semibold bg-white text-slate-900 hover:bg-emerald-50">
                                    Criar conta
                                </Link>
                            </>
                        )}
                    </div>
                </header>

                <div className="relative z-10 flex-1 flex items-center">
                    <div className="max-w-6xl w-full mx-auto px-6 pt-8 pb-24">
                        <h1 className="font-display font-extrabold uppercase leading-[0.88] tracking-tight text-[clamp(3.25rem,min(9vw,12vh),7.5rem)] max-w-[14ch]">
                            Vaga garantida na próxima partida
                        </h1>
                        <p className="mt-6 max-w-xl text-base sm:text-lg text-white/80 leading-relaxed">
                            Encontre jogos perto de você, garanta sua vaga ou entre na fila de espera, faça check-in na quadra e
                            reserve horário. Tudo num lugar só, sem se perder no grupo do WhatsApp.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            {usuario ? (
                                <Link to={painel} className="px-6 py-3.5 rounded-xl bg-[#056839] hover:bg-[#04522d] font-semibold shadow-lg shadow-black/20">
                                    Abrir meu painel
                                </Link>
                            ) : (
                                <>
                                    <Link to="/entrar?modo=criar" className="px-6 py-3.5 rounded-xl bg-[#056839] hover:bg-[#04522d] font-semibold shadow-lg shadow-black/20">
                                        Criar conta grátis
                                    </Link>
                                    <Link to="/entrar" className="px-6 py-3.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 backdrop-blur-md font-semibold">
                                        Já tenho conta
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Placar com números reais do banco */}
                        <dl className="mt-10 inline-grid grid-cols-2 divide-x divide-white/15 rounded-2xl border border-white/15 bg-[#081A33]/50 backdrop-blur-md">
                            <div className="px-5 sm:px-7 py-4">
                                <dt className="text-xs sm:text-sm text-white/65">Partidas hoje</dt>
                                <dd className="font-display text-4xl sm:text-5xl font-bold tabular-nums leading-none mt-1">{resumo ? resumo.atividadesHoje : '–'}</dd>
                            </div>
                            <div className="px-5 sm:px-7 py-4">
                                <dt className="text-xs sm:text-sm text-white/65">Vagas abertas</dt>
                                <dd className="font-display text-4xl sm:text-5xl font-bold tabular-nums leading-none mt-1">{resumo ? resumo.vagasAbertas : '–'}</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            {/* PRÓXIMAS PARTIDAS */}
            <section id="partidas" className="max-w-6xl w-full mx-auto px-6 py-20">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                    <div>
                        <h2 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 leading-none">Próximas partidas</h2>
                        <p className="text-slate-500 mt-3">
                            {totalPartidas > 0 && `${totalPartidas} ${totalPartidas === 1 ? 'partida marcada' : 'partidas marcadas'}. `}
                            {usuario ? 'Clique numa partida para ver os detalhes.' : 'Entre na sua conta para se inscrever ou entrar na fila.'}
                        </p>
                    </div>
                    {/* Sem login a lista abaixo já mostra tudo; logado, o painel tem os filtros */}
                    {usuario && <Link to={painel} className="text-sm font-semibold text-[#056839] hover:underline">Ver no meu painel</Link>}
                </div>

                {carregando && <Carregando texto="Carregando partidas... se o servidor estiver acordando, pode levar até 1 minuto." />}
                {erro && <MensagemErro mensagem={erro} />}
                {!carregando && !erro && partidas.length === 0 && <Vazio texto="Nenhuma partida marcada por enquanto. Volte mais tarde ou crie sua conta para ser avisado." />}

                {partidas.length > 0 && (
                    <ul className="divide-y divide-slate-200 border-y border-slate-200">
                        {partidas.map((partida) => {
                            const data = new Date(partida.dataHora);
                            const ocupadas = Math.round(((partida.vagasTotal - partida.vagasDisponiveis) / partida.vagasTotal) * 100);
                            return (
                                <li key={partida.id}>
                                    <Link to={linkPartida(partida.id)} className="grid grid-cols-[3.5rem_1fr] sm:grid-cols-[4.5rem_1fr_12rem] gap-x-5 gap-y-3 py-5 items-center hover:bg-white transition-colors -mx-3 px-3 rounded-xl">
                                        <div className="text-center">
                                            <p className="font-display text-4xl font-bold leading-none text-slate-900">{data.getDate()}</p>
                                            <p className="text-xs font-semibold text-emerald-700 mt-1">
                                                {data.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}
                                            </p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm text-slate-500 flex flex-wrap items-center">
                                                <span className="w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: partida.categoria?.cor || '#056839' }} />
                                                <span className="font-semibold text-slate-700">{partida.categoria?.nome}</span>
                                                <span className="ml-2">{data.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}, {formatarHora(partida.dataHora)}</span>
                                            </p>
                                            <h3 className="font-semibold text-slate-900 truncate mt-0.5">{partida.titulo}</h3>
                                            <p className="text-sm text-slate-500 flex items-center gap-1 mt-0.5 min-w-0">
                                                <MapPin size={14} className="shrink-0" />
                                                <span className="truncate">{partida.local?.nome}{partida.local?.bairro ? `, ${partida.local.bairro}` : ''}</span>
                                            </p>
                                        </div>
                                        <div className="col-span-2 sm:col-span-1">
                                            <div className="flex items-baseline justify-between gap-2 text-sm">
                                                <span className={`font-semibold ${partida.lotado ? 'text-amber-700' : 'text-slate-900'}`}>
                                                    {partida.lotado ? 'Lotada, tem fila' : `${partida.vagasDisponiveis} de ${partida.vagasTotal} vagas`}
                                                </span>
                                                <span className="text-slate-500">{formatarDinheiro(partida.preco)}</span>
                                            </div>
                                            <div className="mt-2 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                                                <div className={`h-full rounded-full ${partida.lotado ? 'bg-amber-500' : 'bg-[#056839]'}`} style={{ width: `${ocupadas}%` }} />
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                )}

                {partidas.length > 0 && partidas.length < totalPartidas && (
                    <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <button
                            type="button"
                            onClick={verMaisPartidas}
                            disabled={carregandoMais}
                            className="px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 disabled:cursor-wait text-sm font-semibold text-slate-800 cursor-pointer">
                            {carregandoMais ? 'Carregando...' : 'Ver mais partidas'}
                        </button>
                        <p className="text-sm text-slate-500">Mostrando {partidas.length} de {totalPartidas}</p>
                    </div>
                )}
                {erroMais && <div className="mt-4"><MensagemErro mensagem={erroMais} /></div>}
            </section>

            {/* COMO FUNCIONA */}
            <section id="como-funciona" className="bg-white border-y border-slate-200/70">
                <div className="max-w-6xl mx-auto px-6 py-20">
                    <h2 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 leading-none">Como funciona</h2>
                    <ol className="mt-10 grid md:grid-cols-3 gap-10">
                        {PASSOS.map((passo, i) => (
                            <li key={passo.titulo}>
                                <span className="font-display text-6xl font-extrabold text-[#056839] leading-none" aria-hidden="true">{i + 1}</span>
                                <h3 className="mt-3 text-lg font-semibold text-slate-900">{passo.titulo}</h3>
                                <p className="mt-2 text-slate-600 leading-relaxed">{passo.texto}</p>
                            </li>
                        ))}
                    </ol>

                    <div className="mt-14 rounded-2xl bg-[#F6F9F8] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <h3 className="text-lg font-semibold text-slate-900">Organiza jogos no seu bairro?</h3>
                            <p className="text-slate-600 mt-1 max-w-2xl leading-relaxed">
                                Cadastre modalidades e locais, crie partidas com limite de vagas, acompanhe inscritos e fila de espera
                                e confirme a presença de cada atleta na hora do jogo.
                            </p>
                        </div>
                        {/* Organizador logado vai para o painel; atleta logado vai para /entrar, onde pode trocar de conta */}
                        <Link to={usuario?.papel === 'ORGANIZADOR' ? painel : '/entrar'} className="shrink-0 self-start md:self-auto px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800">
                            {usuario?.papel === 'ORGANIZADOR' ? 'Abrir meu painel' : 'Entrar como organizador'}
                        </Link>
                    </div>
                </div>
            </section>

            {/* MODALIDADES (vindas do banco) */}
            {modalidades.length > 0 && (
                <section id="modalidades" className="max-w-6xl w-full mx-auto px-6 py-20">
                    <h2 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 leading-none">Modalidades</h2>
                    <p className="text-slate-500 mt-3">Escolha o seu esporte e encontre quem joga também.</p>
                    <ul className="mt-8 flex flex-wrap gap-2.5">
                        {modalidades.map((modalidade) => (
                            <li key={modalidade.id} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-medium text-slate-700">
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: modalidade.cor || '#056839' }} />
                                {modalidade.nome}
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* CHAMADA FINAL */}
            <section className="bg-[#081A33] text-white">
                <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95] max-w-xl">Pronto para entrar em quadra?</h2>
                    <Link to={usuario ? painel : '/entrar?modo=criar'} className="self-start md:self-auto px-6 py-3.5 rounded-xl bg-[#056839] hover:bg-[#04522d] font-semibold">
                        {usuario ? 'Abrir meu painel' : 'Criar minha conta'}
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
}
