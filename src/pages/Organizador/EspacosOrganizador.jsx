import { FiSearch, FiMapPin, FiStar, FiFilter, FiClock, FiAward } from 'react-icons/fi';
// CORREÇÃO: Nomes atualizados para o Font Awesome 6 (fa6)
import { FaFutbol, FaVolleyball, FaBasketball } from 'react-icons/fa6';
import { useEffect, useState } from 'react';
import { buscarAgenda, criarReserva, listarLocais } from '../../services/esporteService';
import { request } from '../../services/api';
import { formatarData, formatarDinheiro, formatarHora } from '../../utils/formatar';
import { getUsuarioLogado } from '../../services/authService';
import GerenciarLocais from '../../components/GerenciarLocais';

// Ícone pelo tipo do local
const ICONES = { Society: FaFutbol, Areia: FaVolleyball, Quadra: FaBasketball, 'Ginásio': FaBasketball };

// Faixas de horário mostradas em cada quadra
const FAIXAS = [8, 10, 12, 14, 16, 18, 20];

// Chips de filtro: cada um mostra alguns tipos de local
const filterChips = [
    { label: 'Todos os Ambientes', tipos: [] },
    { label: 'Quadras de Areia (Beach Tennis / Futevôlei)', tipos: ['Areia'] },
    { label: 'Campo Society (Gramado Sintético)', tipos: ['Society'] },
    { label: 'Quadras Cobertas (Basquete / Vôlei)', tipos: ['Quadra', 'Ginásio', 'Salão'] },
];

// Data local no formato AAAA-MM-DD (somando dias a partir de hoje)
function diaISO(somarDias) {
    const data = new Date();
    data.setDate(data.getDate() + somarDias);
    return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}-${String(data.getDate()).padStart(2, '0')}`;
}

// Monta os horários do dia marcando como ocupados os que batem com eventos/reservas
function montarHorarios(data, ocupados) {
    return FAIXAS.map((hora) => {
        const inicio = new Date(`${data}T${String(hora).padStart(2, '0')}:00:00`);
        const fim = new Date(inicio.getTime() + 2 * 60 * 60 * 1000);
        const conflito = ocupados.some((o) => new Date(o.dataHora) < fim && new Date(o.fimEm) > inicio);
        return {
            time: `${String(hora).padStart(2, '0')}:00 - ${String(hora + 2).padStart(2, '0')}:00`,
            inicio: inicio.toISOString(),
            fim: fim.toISOString(),
            available: !conflito && inicio > new Date(),
        };
    });
}

export default function EspacosOrganizador() {
    const [locais, setLocais] = useState([]);
    const [agendas, setAgendas] = useState({});
    const [reservas, setReservas] = useState([]);
    const [busca, setBusca] = useState('');
    const [cidade, setCidade] = useState('');
    const [dias, setDias] = useState(0);
    const [chipAtivo, setChipAtivo] = useState(filterChips[0].label);
    const [selecionado, setSelecionado] = useState(null);
    const [verTudo, setVerTudo] = useState(false);
    const [mensagem, setMensagem] = useState('');
    const [versao, setVersao] = useState(0); // muda para recarregar a agenda

    const data = diaISO(dias);
    const organizador = getUsuarioLogado()?.papel === 'ORGANIZADOR';

    // Locais ativos e as reservas do usuário
    useEffect(() => {
        async function carregar() {
            try {
                const [resposta, minhas] = await Promise.all([
                    listarLocais({ ativo: true, limit: 100 }),
                    request('/reservas/minhas'),
                ]);
                setLocais(resposta.data);
                setReservas(minhas.data);
            } catch (err) {
                setMensagem(err.message);
            }
        }
        carregar();
    }, [versao]);

    // Agenda de cada local no dia escolhido
    useEffect(() => {
        if (locais.length === 0) return;
        async function carregarAgendas() {
            try {
                const respostas = await Promise.all(locais.map((local) => buscarAgenda(local.id, data)));
                const mapa = {};
                respostas.forEach((r) => { mapa[r.data.local.id] = r.data.ocupados; });
                setAgendas(mapa);
            } catch (err) {
                setMensagem(err.message);
            }
        }
        carregarAgendas();
    }, [locais, data]);

    async function reservar(local) {
        if (selecionado?.localId !== local.id) {
            setMensagem('Escolha um horário livre nesta quadra antes de reservar.');
            return;
        }
        try {
            await criarReserva({ localId: local.id, dataHoraInicio: selecionado.inicio, dataHoraFim: selecionado.fim });
            setMensagem(`Reserva feita: ${local.name}, ${selecionado.time}.`);
            setSelecionado(null);
            setVersao(versao + 1);
        } catch (err) {
            setMensagem(err.message);
        }
    }

    // Converte os locais da API para o formato de cartão que a tela já usava
    const tiposDoChip = filterChips.find((c) => c.label === chipAtivo).tipos;
    const texto = busca.toLowerCase();
    const courts = locais
        .filter((l) => !cidade || l.cidade === cidade)
        .filter((l) => tiposDoChip.length === 0 || tiposDoChip.includes(l.tipo))
        .filter((l) => !texto || `${l.nome} ${l.bairro} ${l.endereco}`.toLowerCase().includes(texto))
        .map((l) => ({
            id: l.id,
            name: l.nome,
            address: `${l.endereco}${l.bairro ? ` - ${l.bairro}` : ''}, ${l.cidade}`,
            capacity: l.capacidade,
            tags: l.comodidades || [],
            schedule: montarHorarios(data, agendas[l.id] || []),
            price: formatarDinheiro(l.precoHora),
            priceUnit: Number(l.precoHora) > 0 ? '/hora' : '',
            image: l.fotoUrl,
            sport: l.tipo,
            sportIcon: ICONES[l.tipo] || FaFutbol,
        }));

    const cidades = [...new Set(locais.map((l) => l.cidade))];
    const recentPlaces = reservas.map((r) => ({
        name: r.local?.nome || `Local #${r.localId}`,
        type: `${formatarHora(r.dataHoraInicio)} às ${formatarHora(r.dataHoraFim)} • ${r.status}`,
        days: formatarData(r.dataHoraInicio, { day: '2-digit', month: 'short' }),
    }));
    const dataTexto = formatarData(`${data}T12:00:00`, { day: '2-digit', month: 'short' });

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Conteúdo Principal */}
            <div className="flex-1 min-w-0">
                {/* Cabeçalho da Página */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            Espaços & Quadras Disponíveis
                        </h1>
                        <p className="mt-2 text-sm text-slate-500 max-w-2xl">
                            Consulte quadras parceiras, horários vagos e reserve seu espaço para
                            jogar com a sua galera em poucos cliques.
                        </p>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2 text-center">
                        <span className="text-2xl font-bold text-emerald-700">{locais.length}</span>
                        <span className="block text-xs font-medium text-emerald-600">Quadras</span>
                        <span className="block text-[10px] text-slate-500">em toda a região</span>
                    </div>
                </div>

                {/* Barra de Filtros */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                    <div className="flex-1 min-w-48 relative">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Nome de arena, condomínio ou clube..."
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                            className="w-full h-11 rounded-xl bg-white border border-slate-200 pl-11 pr-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                        />
                    </div>
                    <select value={cidade} onChange={(e) => setCidade(e.target.value)} aria-label="Região" className="h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer">
                        <option value="">Todas as Regiões</option>
                        {cidades.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <select value={dias} onChange={(e) => { setDias(Number(e.target.value)); setSelecionado(null); }} aria-label="Data" className="h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer">
                        <option value={0}>Hoje ({formatarData(`${diaISO(0)}T12:00:00`, { day: '2-digit', month: 'long' })})</option>
                        <option value={1}>Amanhã</option>
                        <option value={2}>Depois de amanhã</option>
                        <option value={7}>Daqui a uma semana</option>
                    </select>

                    <button
                        type="button"
                        onClick={() => { setBusca(''); setCidade(''); setChipAtivo(filterChips[0].label); }}
                        title="Limpar filtros"
                        className="h-11 rounded-xl bg-white border border-slate-200 px-4 flex items-center gap-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all">
                        <FiFilter className="w-4 h-4" />
                        Filtros
                    </button>
                </div>

                {/* Chips de Filtro */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {filterChips.map((chip) => (
                        <button
                            key={chip.label}
                            type="button"
                            onClick={() => setChipAtivo(chip.label)}
                            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                                chip.label === chipAtivo
                                    ? 'bg-emerald-500 text-white shadow-sm'
                                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}>
                            {chip.label}
                        </button>
                    ))}
                </div>

                {/* Só o organizador cadastra e edita locais; o atleta usa esta tela para reservar */}
                {organizador && <GerenciarLocais onAlterado={() => setVersao((v) => v + 1)} />}

                {mensagem && <p className="mb-4 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-2">{mensagem}</p>}
                {courts.length === 0 && <p className="text-sm text-slate-500 bg-white border border-dashed border-slate-200 rounded-2xl p-8 text-center">Nenhuma quadra encontrada.</p>}

                {/* Lista de Quadras */}
                <div className="space-y-6">
                    {courts.map((court) => {
                        const SportIcon = court.sportIcon;
                        return (
                            <div
                                key={court.id}
                                className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-md transition-all">
                                {/* Imagem da Quadra */}
                                <div className="relative h-56 bg-slate-200">
                                    {court.image ? (
                                        <img
                                            src={court.image}
                                            alt={court.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-700 to-emerald-500 text-white/80">
                                            <SportIcon className="w-12 h-12" />
                                        </div>
                                    )}
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5 flex items-center gap-2">
                                        <SportIcon className="w-4 h-4 text-emerald-600" />
                                        <span className="text-xs font-semibold text-slate-800">
                                            {court.sport}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5">
                                        <span className="text-xs text-slate-500">a partir de</span>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-lg font-bold text-emerald-700">
                                                {court.price}
                                            </span>
                                            <span className="text-xs text-slate-500">
                                                {court.priceUnit}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Informações */}
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">
                                                {court.name}
                                            </h3>
                                            <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
                                                <FiMapPin className="w-3.5 h-3.5" />
                                                {court.address}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 bg-emerald-50 rounded-lg px-2 py-1">
                                            <FiStar className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                                            <span className="text-sm font-bold text-emerald-700">
                                                {court.capacity}
                                            </span>
                                            <span className="text-xs text-slate-500">
                                                pessoas
                                            </span>
                                        </div>
                                    </div>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {court.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 text-xs font-medium text-slate-600">
                                                <FiAward className="w-3 h-3 text-emerald-600" />
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Horários */}
                                    <div className="mb-4">
                                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
                                            <FiClock className="w-3.5 h-3.5" />
                                            Horários livres em {dataTexto}:
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {court.schedule.map((slot) => (
                                                <button
                                                    key={slot.time}
                                                    type="button"
                                                    disabled={!slot.available}
                                                    onClick={() => setSelecionado({ localId: court.id, ...slot })}
                                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                                        selecionado?.localId === court.id && selecionado.time === slot.time
                                                            ? 'bg-emerald-500 text-white border border-emerald-500'
                                                            : slot.available
                                                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                                                            : 'bg-slate-100 text-slate-400 line-through cursor-not-allowed'
                                                    }`}>
                                                    {slot.time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Botão Reservar */}
                                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                        <span className="text-xs text-slate-500">
                                            {selecionado?.localId === court.id
                                                ? `Horário escolhido: ${selecionado.time}`
                                                : 'Selecione para avançar'}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => reservar(court)}
                                            className="h-10 px-6 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 transition-all shadow-sm flex items-center gap-2">
                                            Reservar Horário
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Sidebar Direita - Onde você já jogou */}
            <aside className="w-full lg:w-80 shrink-0">
                <div className="bg-white rounded-2xl border border-slate-100 p-6 sticky top-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-bold text-slate-900">Minhas reservas</h2>
                        <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">
                            Recentes
                        </span>
                    </div>

                    <div className="space-y-3">
                        {recentPlaces.length === 0 && <p className="text-xs text-slate-500">Você ainda não reservou nenhum horário.</p>}
                        {(verTudo ? recentPlaces : recentPlaces.slice(0, 3)).map((place, index) => (
                            <div
                                key={index}
                                className="p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 transition-all cursor-pointer group">
                                <div className="flex items-start justify-between mb-1">
                                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                                        {place.name}
                                    </h3>
                                    <span className="text-[10px] text-slate-400">{place.days}</span>
                                </div>
                                <p className="text-xs text-slate-500">{place.type}</p>
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => setVerTudo(!verTudo)}
                        className="w-full mt-4 h-10 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-all">
                        {verTudo ? 'Mostrar menos' : 'Ver histórico completo'}
                    </button>
                </div>
            </aside>
        </div>
    );
}
