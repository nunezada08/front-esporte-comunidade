import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    CalendarCheck, CalendarDays, CheckCircle2, ChevronDown, Hourglass, MapPin,
    Search, Ticket, User, UserPlus, X,
} from 'lucide-react';
import {
    FaBasketball, FaFutbol, FaPersonBiking, FaPersonRunning, FaPersonSwimming,
    FaTableTennisPaddleBall, FaTrophy, FaVolleyball,
} from 'react-icons/fa6';

import { MensagemErro } from '../../components/ui/Estados';
import {
    cancelarInscricao, inscrever, listarCategorias, listarEventos, listarLocais,
    minhasFilas, minhasInscricoes, resumoEventos, sairDaFila,
} from '../../services/esporteService';
import { formatarHora } from '../../utils/formatar';

// Ícone de cada modalidade (campo "icone" da categoria no banco)
const ICONES = {
    futebol: FaFutbol,
    futsal: FaFutbol,
    volei: FaVolleyball,
    'beach-tennis': FaTableTennisPaddleBall,
    tennis: FaTableTennisPaddleBall,
    basquete: FaBasketball,
    corrida: FaPersonRunning,
    natacao: FaPersonSwimming,
    ciclismo: FaPersonBiking,
};
function IconeModalidade({ categoria, ...props }) {
    const Icone = ICONES[categoria?.icone] ?? FaTrophy;
    return <Icone {...props} />;
}

const POR_PAGINA = 12;
const MAX_POR_PAGINA = 96;

const maiuscula = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

// "Ter, 13 Mai • 19:30"
function rotuloData(iso) {
    const data = new Date(iso);
    const dia = data.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
    const mes = data.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
    return `${maiuscula(dia)}, ${data.getDate()} ${maiuscula(mes)} • ${formatarHora(iso)}`;
}

const hojeISO = () => {
    const agora = new Date();
    agora.setMinutes(agora.getMinutes() - agora.getTimezoneOffset());
    return agora.toISOString().slice(0, 10);
};

// Foto da partida: a da partida, senão a do local, senão a da modalidade, senão um degradê com a cor da modalidade
function FotoPartida({ evento }) {
    const [falhou, setFalhou] = useState(false);
    const src = evento.imagemUrl || evento.local?.fotoUrl || evento.categoria?.imagemUrl;
    const cor = evento.categoria?.cor || '#056839';
    return (
        <div className="relative h-32 sm:h-36 overflow-hidden" style={{ background: `linear-gradient(135deg, ${cor}, #081A33)` }}>
            {src && !falhou && (
                <img src={src} alt="" loading="lazy" onError={() => setFalhou(true)} className="absolute inset-0 w-full h-full object-cover" />
            )}
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 text-slate-800 text-xs font-semibold shadow-sm">
                <IconeModalidade categoria={evento.categoria} className="w-3 h-3" style={{ color: cor }} aria-hidden="true" />
                {evento.categoria?.nome}
            </span>
            <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-white/95 text-slate-800 text-xs font-semibold shadow-sm">
                {rotuloData(evento.dataHora)}
            </span>
        </div>
    );
}

function CartaoSkeleton() {
    return (
        <div className="rounded-2xl bg-white border border-slate-100 overflow-hidden animate-pulse" aria-hidden="true">
            <div className="h-32 sm:h-36 bg-slate-200" />
            <div className="p-5 space-y-3">
                <div className="h-5 w-3/4 rounded bg-slate-200" />
                <div className="h-3 w-1/2 rounded bg-slate-200" />
                <div className="h-3 w-2/3 rounded bg-slate-200" />
                <div className="h-10 rounded-lg bg-slate-200 mt-4" />
            </div>
        </div>
    );
}

export default function ExplorarAtividadesAtleta() {
    // Filtros
    const [busca, setBusca] = useState('');
    const [buscaAplicada, setBuscaAplicada] = useState('');
    const [bairro, setBairro] = useState('');
    const [vagas, setVagas] = useState('');
    const [data, setData] = useState('');
    const [categoriaId, setCategoriaId] = useState('');
    const [pagina, setPagina] = useState(1);

    // Dados vindos do banco (API)
    const [resumo, setResumo] = useState(null);
    const [modalidades, setModalidades] = useState([]);
    const [bairros, setBairros] = useState([]);
    // Resultado da última busca; "chave" diz a quais filtros ele pertence
    const [resultado, setResultado] = useState({ chave: null, eventos: [], total: 0, minhas: { confirmadas: {}, fila: {} }, erro: '' });
    const [versao, setVersao] = useState(0);
    const [agindo, setAgindo] = useState(null);
    const [aviso, setAviso] = useState(null); // { titulo, texto, tipo }

    // Espera o atleta parar de digitar antes de buscar
    useEffect(() => {
        const t = setTimeout(() => {
            setBuscaAplicada(busca.trim());
            setPagina(1);
        }, 400);
        return () => clearTimeout(t);
    }, [busca]);

    // Dados que não dependem dos filtros
    useEffect(() => {
        resumoEventos().then((r) => setResumo(r.data)).catch(() => setResumo(null));
        listarCategorias().then((r) => setModalidades(r.data.filter((m) => m.ativo !== false))).catch(() => setModalidades([]));
        listarLocais({ limit: 100 })
            .then((r) => setBairros([...new Set(r.data.map((l) => l.bairro).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'))))
            .catch(() => setBairros([]));
    }, [versao]);


    const filtros = {
        status: 'ATIVO',
        ordenar: 'data',
        limit: Math.min(POR_PAGINA * pagina, MAX_POR_PAGINA),
        q: buscaAplicada,
        bairro,
        vagas,
        categoria: categoriaId,

        ...(data ? { data } : { periodo: 'futuros' }),
    };
    const chave = JSON.stringify(filtros);
    const carregando = resultado.chave !== chave;
    const { eventos, total, minhas, erro } = resultado;

    useEffect(() => {
        let cancelado = false;
        Promise.all([listarEventos(filtros), minhasInscricoes({ periodo: 'proximas' }), minhasFilas()])
            .then(([lista, insc, filas]) => {
                if (cancelado) return;
                const confirmadas = {};
                insc.data.filter((i) => i.status !== 'CANCELADO').forEach((i) => { confirmadas[i.eventoId] = i.id; });
                const fila = {};
                filas.data.forEach((f) => { fila[f.evento?.id ?? f.eventoId] = f.posicao; });
                setResultado({ chave, eventos: lista.data, total: lista.total ?? lista.data.length, minhas: { confirmadas, fila }, erro: '' });
            })
            .catch((err) => {
                if (!cancelado) setResultado({ chave, eventos: [], total: 0, minhas: { confirmadas: {}, fila: {} }, erro: err.message });
            });
        return () => { cancelado = true; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [chave, versao]);

    // Mensagem que some sozinha
    useEffect(() => {
        if (!aviso) return undefined;
        const t = setTimeout(() => setAviso(null), 5000);
        return () => clearTimeout(t);
    }, [aviso]);

    const filtrosAtivos = Boolean(buscaAplicada || bairro || vagas || data || categoriaId);
    const mudar = (setter) => (valor) => { setter(valor); setPagina(1); };

    function limparFiltros() {
        setBusca(''); setBuscaAplicada(''); setBairro(''); setVagas(''); setData(''); setCategoriaId(''); setPagina(1);
    }

    async function inscreverSe(evento) {
        setAgindo(evento.id);
        try {
            const resposta = await inscrever(evento.id);
            setAviso(resposta.posicao
                ? { titulo: 'Você está na lista de espera', texto: `${evento.titulo} está lotada. Você é o ${resposta.posicao}º da fila e será avisado se abrir vaga.`, tipo: 'espera' }
                : { titulo: 'Inscrição confirmada!', texto: `Sua vaga em ${evento.titulo} foi reservada.`, tipo: 'ok' });
            setVersao((v) => v + 1);
        } catch (err) {
            setAviso({ titulo: 'Não foi possível se inscrever', texto: err.message, tipo: 'erro' });
        } finally {
            setAgindo(null);
        }
    }

    async function cancelar(evento) {
        if (!window.confirm(`Cancelar sua inscrição em "${evento.titulo}"?`)) return;
        setAgindo(evento.id);
        try {
            await cancelarInscricao(minhas.confirmadas[evento.id]);
            setAviso({ titulo: 'Inscrição cancelada', texto: `Você saiu de ${evento.titulo}.`, tipo: 'ok' });
            setVersao((v) => v + 1);
        } catch (err) {
            setAviso({ titulo: 'Não foi possível cancelar', texto: err.message, tipo: 'erro' });
        } finally {
            setAgindo(null);
        }
    }

    async function sairDaEspera(evento) {
        if (!window.confirm(`Sair da lista de espera de "${evento.titulo}"?`)) return;
        setAgindo(evento.id);
        try {
            await sairDaFila(evento.id);
            setAviso({ titulo: 'Você saiu da lista de espera', texto: evento.titulo, tipo: 'ok' });
            setVersao((v) => v + 1);
        } catch (err) {
            setAviso({ titulo: 'Não foi possível sair da fila', texto: err.message, tipo: 'erro' });
        } finally {
            setAgindo(null);
        }
    }

    const campo = 'w-full min-h-11 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500';
    const temMais = eventos.length < total && POR_PAGINA * pagina < MAX_POR_PAGINA;

    const chips = useMemo(() => [{ id: '', nome: 'Todas' }, ...modalidades], [modalidades]);

    return (
        <>
            <div className="w-full max-w-6xl">
                    {/* Título + números do dia (vindos do banco) */}
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div className="min-w-0">
                            <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-[11px] font-semibold">Agenda esportiva</span>
                            <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Explorar &amp; Reservar Atividades</h1>
                            <p className="mt-2 text-sm text-slate-500 max-w-xl">
                                Encontre partidas abertas, treinos coletivos e quadras disponíveis perto de você. Reserve sua vaga em segundos.
                            </p>
                        </div>
                        <dl className="flex gap-4">
                            <div className="flex items-center gap-3 rounded-2xl bg-white border border-slate-100 shadow-sm px-4 py-3 min-w-[9.5rem]">
                                <span className="w-9 h-9 rounded-lg bg-emerald-500 text-white flex items-center justify-center"><CalendarCheck size={18} aria-hidden="true" /></span>
                                <div className="flex flex-col-reverse">
                                    <dt className="text-xs text-slate-500 mt-1">Atividades hoje</dt>
                                    <dd className="text-xl font-bold text-slate-900 leading-none tabular-nums">{resumo ? resumo.atividadesHoje : '–'}</dd>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 rounded-2xl bg-white border border-slate-100 shadow-sm px-4 py-3 min-w-[9.5rem]">
                                <span className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center"><UserPlus size={18} aria-hidden="true" /></span>
                                <div className="flex flex-col-reverse">
                                    <dt className="text-xs text-slate-500 mt-1">Vagas abertas</dt>
                                    <dd className="text-xl font-bold text-slate-900 leading-none tabular-nums">{resumo ? resumo.vagasAbertas : '–'}</dd>
                                </div>
                            </div>
                        </dl>
                    </div>

                    {/* Filtros */}
                    <section className="mt-6 rounded-2xl bg-white border border-slate-100 shadow-sm p-4 sm:p-5" aria-label="Filtros">
                        <div className="grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
                            <label className="relative">
                                <span className="sr-only">Buscar por título, organizador ou arena</span>
                                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                                <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por título, organizador ou arena..." className={`${campo} pl-10 pr-3`} />
                            </label>
                            <label className="relative">
                                <span className="sr-only">Bairro / Local</span>
                                <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden="true" />
                                <select value={bairro} onChange={(e) => mudar(setBairro)(e.target.value)} className={`${campo} appearance-none pl-10 pr-9 cursor-pointer`}>
                                    <option value="">Bairro / Local: Todos</option>
                                    {bairros.map((b) => <option key={b} value={b}>{b}</option>)}
                                </select>
                                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden="true" />
                            </label>
                            <label className="relative">
                                <span className="sr-only">Vagas</span>
                                <Ticket size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden="true" />
                                <select value={vagas} onChange={(e) => mudar(setVagas)(e.target.value)} className={`${campo} appearance-none pl-10 pr-9 cursor-pointer`}>
                                    <option value="">Vagas: Todas</option>
                                    <option value="com_vagas">Vagas: Com vagas</option>
                                    <option value="lotados">Vagas: Lotadas (fila)</option>
                                </select>
                                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden="true" />
                            </label>
                            <label className="relative">
                                <span className="sr-only">Data</span>
                                <CalendarDays size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden="true" />
                                <input type="date" value={data} min={hojeISO()} onChange={(e) => mudar(setData)(e.target.value)} className={`${campo} pl-10 pr-3`} />
                            </label>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs text-slate-500 mr-1">Modalidade:</span>
                                {chips.map((m) => {
                                    const ativo = String(categoriaId) === String(m.id);
                                    return (
                                        <button
                                            key={m.id || 'todas'}
                                            type="button"
                                            aria-pressed={ativo}
                                            onClick={() => mudar(setCategoriaId)(m.id)}
                                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${ativo ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                        >
                                            {m.id !== '' && <IconeModalidade categoria={m} className="w-3 h-3" aria-hidden="true" />}
                                            {m.nome}
                                        </button>
                                    );
                                })}
                            </div>
                            <div className="flex items-center gap-3 text-xs text-slate-500">
                                {filtrosAtivos && (
                                    <button type="button" onClick={limparFiltros} className="font-semibold text-emerald-700 hover:underline cursor-pointer">Limpar filtros</button>
                                )}
                                <span aria-live="polite">{carregando ? 'Buscando...' : `Mostrando ${eventos.length} ${eventos.length === 1 ? 'atividade' : 'atividades'}`}</span>
                            </div>
                        </div>
                    </section>

                    {/* Lista */}
                    <section className="mt-6" aria-label="Atividades">
                        {erro && <MensagemErro mensagem={erro} />}

                        {carregando && (
                            <>
                                <p className="sr-only">Carregando atividades...</p>
                                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                    {Array.from({ length: 6 }, (_, i) => <CartaoSkeleton key={i} />)}
                                </div>
                                <p className="mt-4 text-xs text-slate-500 text-center">Se o servidor estiver acordando, pode levar até 1 minuto.</p>
                            </>
                        )}

                        {!carregando && !erro && eventos.length === 0 && (
                            <div className="rounded-2xl bg-white border border-dashed border-slate-200 p-10 text-center">
                                <p className="text-sm text-slate-600">Nenhuma atividade encontrada com esses filtros.</p>
                                {filtrosAtivos && (
                                    <button type="button" onClick={limparFiltros} className="mt-3 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 cursor-pointer">
                                        Limpar filtros
                                    </button>
                                )}
                            </div>
                        )}

                        {!carregando && eventos.length > 0 && (
                            <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                {eventos.map((evento) => {
                                    const inscritoId = minhas.confirmadas[evento.id];
                                    const posicaoFila = minhas.fila[evento.id];
                                    const ocupando = agindo === evento.id;
                                    const local = evento.local || {};
                                    return (
                                        <li key={evento.id} className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                                            <Link to={`/atleta/quadra?evento=${evento.id}`} aria-label={`Ver detalhes de ${evento.titulo}`}>
                                                <FotoPartida evento={evento} />
                                            </Link>
                                            <div className="p-5 flex-1 flex flex-col">
                                                <h2 className="text-lg font-bold text-slate-900 leading-snug">
                                                    <Link to={`/atleta/quadra?evento=${evento.id}`} className="hover:underline">{evento.titulo}</Link>
                                                </h2>
                                                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
                                                    <MapPin size={13} className="shrink-0 text-blue-600" aria-hidden="true" />
                                                    <span className="truncate">{local.nome}{local.bairro ? ` - ${local.bairro}` : ''}</span>
                                                </p>
                                                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
                                                    <User size={13} className="shrink-0" aria-hidden="true" />
                                                    <span className="truncate">Organizado por <strong className="font-semibold text-slate-800">{evento.organizador?.nome}</strong></span>
                                                </p>

                                                <div className="mt-4 pt-3 border-t border-dashed border-slate-200 flex items-center justify-between text-xs">
                                                    <span className="text-slate-500">Ocupação</span>
                                                    {evento.lotado ? (
                                                        <span className="font-semibold text-amber-700">{evento.naListaEspera > 0 ? `Lotado - ${evento.naListaEspera} na espera` : 'Lotado - fila aberta'}</span>
                                                    ) : (
                                                        <span className="font-semibold text-emerald-700">{evento.vagasOcupadas}/{evento.vagasTotal} vagas</span>
                                                    )}
                                                </div>

                                                <div className="pt-4 mt-auto">
                                                    {inscritoId ? (
                                                        <div className="flex gap-2">
                                                            <span className="flex-1 inline-flex items-center justify-center gap-2 min-h-11 rounded-lg bg-emerald-50 text-emerald-700 text-sm font-semibold border border-emerald-200">
                                                                <CheckCircle2 size={16} aria-hidden="true" /> Inscrito
                                                            </span>
                                                            <button type="button" disabled={ocupando} onClick={() => cancelar(evento)} className="px-3 min-h-11 rounded-lg border border-slate-200 bg-white hover:bg-red-50 hover:text-red-600 text-sm font-semibold text-slate-600 disabled:opacity-50 cursor-pointer">
                                                                {ocupando ? '...' : 'Cancelar'}
                                                            </button>
                                                        </div>
                                                    ) : posicaoFila ? (
                                                        <div className="flex gap-2">
                                                            <span className="flex-1 inline-flex items-center justify-center gap-2 min-h-11 rounded-lg bg-amber-50 text-amber-700 text-sm font-semibold border border-amber-200">
                                                                <Hourglass size={16} aria-hidden="true" /> {posicaoFila}º na fila
                                                            </span>
                                                            <button type="button" disabled={ocupando} onClick={() => sairDaEspera(evento)} className="px-3 min-h-11 rounded-lg border border-slate-200 bg-white hover:bg-red-50 hover:text-red-600 text-sm font-semibold text-slate-600 disabled:opacity-50 cursor-pointer">
                                                                {ocupando ? '...' : 'Sair'}
                                                            </button>
                                                        </div>
                                                    ) : evento.lotado ? (
                                                        <button type="button" disabled={ocupando} onClick={() => inscreverSe(evento)} className="w-full inline-flex items-center justify-center gap-2 min-h-11 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold disabled:opacity-60 cursor-pointer">
                                                            <Hourglass size={16} aria-hidden="true" /> {ocupando ? 'Aguarde...' : 'Entrar na Lista de Espera'}
                                                        </button>
                                                    ) : (
                                                        <button type="button" disabled={ocupando} onClick={() => inscreverSe(evento)} className="w-full inline-flex items-center justify-center gap-2 min-h-11 rounded-lg bg-[#056839] hover:bg-[#04522d] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer">
                                                            <CheckCircle2 size={16} aria-hidden="true" /> {ocupando ? 'Aguarde...' : 'Inscrever-se'}
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}

                        {!carregando && temMais && (
                            <div className="mt-8 text-center">
                                <button type="button" onClick={() => setPagina((p) => p + 1)} className="px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 cursor-pointer">
                                    Ver mais atividades
                                </button>
                                <p className="mt-2 text-xs text-slate-500">Mostrando {eventos.length} de {total}</p>
                            </div>
                        )}
                    </section>
            </div>


            {aviso && (
                <div role="status" className="fixed bottom-6 right-4 sm:right-6 z-50 w-[calc(100%-2rem)] sm:w-96 flex items-start gap-3 rounded-xl bg-white border border-slate-100 shadow-xl p-4">
                    <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-white ${aviso.tipo === 'erro' ? 'bg-red-600' : aviso.tipo === 'espera' ? 'bg-amber-600' : 'bg-emerald-600'}`}>
                        {aviso.tipo === 'erro' ? <X size={16} /> : aviso.tipo === 'espera' ? <Hourglass size={16} /> : <CheckCircle2 size={16} />}
                    </span>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900">{aviso.titulo}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{aviso.texto}</p>
                    </div>
                    <button type="button" onClick={() => setAviso(null)} aria-label="Fechar aviso" className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                        <X size={16} />
                    </button>
                </div>
            )}
        </>
    );
}