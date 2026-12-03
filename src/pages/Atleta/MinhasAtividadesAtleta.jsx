import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listarEventos, minhasFilas, minhasInscricoes, inscrever, sairDaFila, avaliarEvento } from '../../services/esporteService';
import { formatarData, formatarDinheiro, formatarHora, iniciais, NIVEIS } from '../../utils/formatar';
import {
  FiCalendar, FiClock, FiMapPin, FiUsers, FiCheck, FiCheckCircle,
  FiAlertTriangle, FiChevronDown, FiChevronRight, FiBell, FiTrendingUp,
  FiAward, FiDollarSign, FiZap, FiList, FiX,
} from 'react-icons/fi';
import { FaFutbol, FaVolleyball, FaBasketball } from 'react-icons/fa6';

/* ------------------------------------------------------------------ */
/*  DADOS MOCKADOS                                                     */
/* ------------------------------------------------------------------ */

const tabs = ['Todas', 'Confirmadas', 'Na Fila de Espera', 'Concluídas'];

// Ícone de cada modalidade (pelo campo "icone" da categoria no banco)
const ICONES = { futebol: FaFutbol, futsal: FaFutbol, volei: FaVolleyball, 'beach-tennis': FaVolleyball, basquete: FaBasketball };

const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

// Texto "Terça-feira, 20:00 – 21:30" a partir do evento
function horario(evento) {
  const dia = formatarData(evento.dataHora, { weekday: 'long' });
  const fim = evento.fimEm || new Date(new Date(evento.dataHora).getTime() + evento.duracaoMin * 60000).toISOString();
  return `${dia.charAt(0).toUpperCase()}${dia.slice(1)}, ${formatarHora(evento.dataHora)} – ${formatarHora(fim)}`;
}

function tempoParaComecar(iso) {
  const minutos = Math.round((new Date(iso) - new Date()) / 60000);
  if (minutos <= 0) return 'Em andamento';
  if (minutos < 60) return `Começa em ${minutos} min`;
  if (minutos < 60 * 24) return `Começa em ${Math.round(minutos / 60)} h`;
  return `Em ${Math.round(minutos / 1440)} dias`;
}

/* ------------------------------------------------------------------ */
/*  COMPONENTE                                                         */
/* ------------------------------------------------------------------ */

export function MinhasAtividadesAtleta() {
  const [activeTab, setActiveTab] = useState('Todas');
  const [reminderOn, setReminderOn] = useState(true);
  const [indicatorOpen, setIndicatorOpen] = useState(true);
  const navigate = useNavigate();
  const [proximas, setProximas] = useState([]);
  const [filas, setFilas] = useState([]);
  const [concluidas, setConcluidas] = useState([]);
  const [eventoComVaga, setEventoComVaga] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [mensagem, setMensagem] = useState('');

  const [versao, setVersao] = useState(0); // muda para recarregar os dados
  const [avaliando, setAvaliando] = useState(null); // id do evento sendo avaliado
  const [nota, setNota] = useState('5');
  const [comentario, setComentario] = useState('');

  // Busca na API as inscrições, filas e uma partida com vaga aberta
  useEffect(() => {
    async function carregar() {
      try {
        const [insc, fila, passadas, comVaga] = await Promise.all([
          minhasInscricoes({ periodo: 'proximas' }),
          minhasFilas(),
          minhasInscricoes({ periodo: 'passadas', status: 'PRESENTE' }),
          listarEventos({ periodo: 'futuros', status: 'ATIVO', vagas: 'com_vagas', limit: 10 }),
        ]);
        const ativas = insc.data.filter((i) => i.status !== 'CANCELADO');
        setProximas(ativas);
        setFilas(fila.data);
        setConcluidas(passadas.data);
        // Sugere uma partida em que o atleta ainda não está inscrito
        const meus = ativas.map((i) => i.eventoId);
        setEventoComVaga(comVaga.data.find((e) => !meus.includes(e.id)) || null);
      } catch (err) {
        setMensagem(err.message);
      } finally {
        setCarregando(false);
      }
    }

    carregar();
  }, [versao]);

  async function garantirVaga() {
    try {
      await inscrever(eventoComVaga.id);
      setMensagem(`Inscrição confirmada em "${eventoComVaga.titulo}"!`);
      setVersao(versao + 1);
    } catch (err) {
      setMensagem(err.message);
    }
  }

  async function sair(eventoId, titulo) {
    if (!window.confirm(`Sair da lista de espera de "${titulo}"?`)) return;
    try {
      await sairDaFila(eventoId);
      setMensagem('Você saiu da lista de espera.');
      setVersao(versao + 1);
    } catch (err) {
      setMensagem(err.message);
    }
  }

  async function enviarAvaliacao(e) {
    e.preventDefault();
    try {
      await avaliarEvento({ eventoId: avaliando, nota: Number(nota), comentario: comentario.trim() || undefined });
      setMensagem('Obrigado! Sua avaliação foi registrada.');
      setAvaliando(null);
      setComentario('');
      setNota('5');
    } catch (err) {
      setMensagem(err.message);
    }
  }

  // Monta os cartões no mesmo formato que a tela já usava
  const paraCartao = (evento, extra = {}) => ({
    id: evento.id,
    sport: evento.categoria?.nome,
    sportIcon: ICONES[evento.categoria?.icone] || FaFutbol,
    title: evento.titulo,
    timeLabel: horario(evento),
    location: `${evento.local?.nome}${evento.local?.bairro ? ` – ${evento.local.bairro}` : ''}`,
    action: 'Ver Escalação',
    badge: evento.vagasDisponiveis > 0 ? `${evento.vagasDisponiveis} vagas disponíveis` : `${evento.vagasTotal} confirmações / ${evento.vagasTotal}`,
    badgeColor: 'text-blue-600 bg-blue-50 border-blue-200',
    tipo: 'confirmada',
    ...extra,
  });

  const primeira = proximas[0]?.evento;
  const upcomingMatch = primeira && {
    title: primeira.titulo,
    day: String(new Date(primeira.dataHora).getDate()).padStart(2, '0'),
    month: MESES[new Date(primeira.dataHora).getMonth()],
    capacity: `${primeira.vagasTotal - primeira.vagasDisponiveis}/${primeira.vagasTotal}`,
    timeLabel: horario(primeira),
    location: `${primeira.local?.nome} (${primeira.local?.tipo})`,
    progress: Math.round(((primeira.vagasTotal - primeira.vagasDisponiveis) / primeira.vagasTotal) * 100),
    progressNote: primeira.vagasDisponiveis > 0 ? `${primeira.vagasDisponiveis} vagas restantes` : '100% preenchido (sem vagas remanescentes)',
    confirmedCount: primeira.vagasTotal - primeira.vagasDisponiveis,
    organizer: primeira.organizador?.nome,
    organizerStatus: NIVEIS[primeira.nivel],
    amount: formatarDinheiro(primeira.preco),
    amountStatus: proximas[0].status === 'PRESENTE' ? 'Check-in feito' : 'Confirmado',
    initials: [iniciais(primeira.organizador?.nome)],
  };

  const confirmadas = proximas.slice(1).map((i) => paraCartao(i.evento));
  const naFila = filas.map((f) => paraCartao(f.evento, {
    tipo: 'fila',
    warning: `Você é o ${f.posicao}º da lista de espera. Se alguém cancelar, sua vaga é confirmada automaticamente e você recebe uma notificação.`,
    badge: `${f.posicao}º na fila`,
  }));
  const jogadas = concluidas.map((i) => paraCartao(i.evento, { action: 'Ver Detalhes', badge: 'Concluída', tipo: 'concluida' }));
  const scheduledMatches = {
    Todas: [...confirmadas, ...naFila],
    Confirmadas: confirmadas,
    'Na Fila de Espera': naFila,
    Concluídas: jogadas,
  }[activeTab];

  const weeklyIndicator = {
    month: new Date().toLocaleDateString('pt-BR', { month: 'long' }),
    title: eventoComVaga ? `Vaga aberta: ${eventoComVaga.categoria?.nome}!` : 'Nenhuma vaga aberta agora',
    message: eventoComVaga ? `${eventoComVaga.organizador?.nome} tem ${eventoComVaga.vagasDisponiveis} vaga(s) em "${eventoComVaga.titulo}" (${horario(eventoComVaga)}).` : 'Volte mais tarde para ver novas partidas.',
    price: eventoComVaga ? formatarDinheiro(eventoComVaga.preco) : '—',
    tag: eventoComVaga ? NIVEIS[eventoComVaga.nivel] : '',
  };
  const monthSummary = { label: 'Partidas Jogadas', value: concluidas.length };

  // "Grupos": organizadores das partidas em que o atleta está inscrito
  const organizadores = [...new Set(proximas.map((i) => i.evento.organizador?.nome).filter(Boolean))];
  const groups = organizadores.map((nome) => ({
    name: `Partidas de ${nome}`,
    members: [iniciais(nome), `+${proximas.filter((i) => i.evento.organizador?.nome === nome).length}`],
  }));

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* ===================== CONTEÚDO PRINCIPAL ===================== */}
      <div className="flex-1 min-w-0">
        {/* Cabeçalho da página */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Minhas Atividades & Partidas
            </h1>
            <p className="mt-2 text-sm text-slate-500 max-w-2xl">
              Gerencie suas presenças confirmadas, listas de espera e histórico
              esportivo em tempo real.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/atleta/espacos')}
            className="shrink-0 h-10 px-4 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 transition-all shadow-sm flex items-center gap-2"
          >
            <FiZap className="w-4 h-4" />
            Explorar Novos Horários
          </button>
        </div>

        {/* Abas + modo de visualização */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Modo de visualização:</span>
            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-all"
            >
              <FiList className="w-3.5 h-3.5" />
              Grade Ativa
              <FiChevronDown className="w-3 h-3 text-slate-400" />
            </button>
          </div>
        </div>

        {mensagem && <p className="mb-4 text-sm font-medium text-blue-700 bg-blue-50 rounded-xl px-4 py-2">{mensagem}</p>}
        {carregando && <p className="mb-4 text-sm text-slate-500 animate-pulse">Carregando suas partidas...</p>}
        {!carregando && !upcomingMatch && <p className="mb-8 text-sm text-slate-500 bg-white border border-dashed border-slate-200 rounded-2xl p-6 text-center">Você não tem partidas agendadas.</p>}

        {/* ============ PRÓXIMA PARTIDA IMEDIATA ============ */}
        {upcomingMatch && (<>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <FiCalendar className="w-4 h-4 text-blue-600" />
            Próxima Partida Imediata
          </h2>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wide">
            <FiZap className="w-3 h-3" />
            {tempoParaComecar(primeira.dataHora)}
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-8">
          {/* Badges + título */}
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                  <FiCheckCircle className="w-3.5 h-3.5" />
                  Confirmado no Atleta
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-medium">
                  <FiCheck className="w-3.5 h-3.5" />
                  Presença Confirmada
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {upcomingMatch.title}
              </h3>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <FiClock className="w-3.5 h-3.5" />
                  {upcomingMatch.timeLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiMapPin className="w-3.5 h-3.5" />
                  {upcomingMatch.location}
                </span>
              </div>
            </div>

            {/* Bloco de data */}
            <div className="shrink-0 flex flex-col items-center rounded-xl bg-blue-600 text-white px-4 py-3">
              <span className="text-2xl font-bold leading-none">{upcomingMatch.day}</span>
              <span className="text-[10px] font-semibold tracking-wider mt-0.5">
                {upcomingMatch.month}
              </span>
              <span className="mt-1 text-[10px] font-medium bg-blue-700/60 rounded px-1.5 py-0.5">
                {upcomingMatch.capacity}
              </span>
            </div>
          </div>

          {/* Barra de progresso */}
          <div className="mt-5">
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${upcomingMatch.progress}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-500">{upcomingMatch.progressNote}</p>
          </div>

          {/* Lembrar da partida */}
          <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
            <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <FiBell className="w-4 h-4 text-blue-600" />
              Lembrar da partida
            </span>
            <button
              type="button"
              onClick={() => setReminderOn((v) => !v)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                reminderOn ? 'bg-emerald-500' : 'bg-slate-300'
              }`}
              aria-pressed={reminderOn}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                  reminderOn ? 'left-[22px]' : 'left-0.5'
                }`}
              />
            </button>
          </div>

          {/* Rodapé do card: jogadores + organizador + valor */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {upcomingMatch.initials.map((ini) => (
                  <span
                    key={ini}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white text-[11px] font-bold ring-2 ring-white"
                  >
                    {ini}
                  </span>
                ))}
              </div>
              <div className="text-xs">
                <span className="font-semibold text-slate-700">
                  {upcomingMatch.confirmedCount} atletas confirmados
                </span>
                <span className="block text-slate-400">Organizador: {upcomingMatch.organizer}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                {upcomingMatch.organizerStatus}
              </span>
              <span className="flex items-center gap-1.5 text-sm font-bold text-slate-800">
                <FiDollarSign className="w-4 h-4 text-emerald-600" />
                {upcomingMatch.amount}
              </span>
              <span className="px-2 py-1 rounded-md bg-emerald-500 text-white text-[11px] font-semibold">
                {upcomingMatch.amountStatus}
              </span>
            </div>
          </div>
        </div>
        </>)}

        {/* ============ OUTRAS PARTIDAS AGENDADAS ============ */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <FiCalendar className="w-4 h-4 text-blue-600" />
            Outras Partidas Agendadas
          </h2>
          <span className="text-xs font-medium text-slate-500">{scheduledMatches.length} partidas</span>
        </div>

        <div className="space-y-4">
          {scheduledMatches.map((match) => {
            const Icon = match.sportIcon;
            return (
              <div
                key={match.id}
                className={`bg-white rounded-2xl border p-5 shadow-sm ${
                  match.warning
                    ? 'border-slate-200 border-l-4 border-l-amber-400'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
                        <Icon className="w-3.5 h-3.5" />
                        {match.sport}
                      </span>
                      {match.tipo === 'fila' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium">
                          <FiClock className="w-3 h-3" />
                          Na fila de espera
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                          <FiCheck className="w-3 h-3" />
                          {match.tipo === 'concluida' ? 'Presença confirmada' : 'Confirmada'}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{match.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 mt-1.5 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <FiClock className="w-3.5 h-3.5" />
                        {match.timeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FiMapPin className="w-3.5 h-3.5" />
                        {match.location}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <button
                      type="button"
                      onClick={() => navigate(`/atleta/quadra?evento=${match.id}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                    >
                      {match.action}
                      <FiChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <span
                      className={`mt-2 inline-block px-2.5 py-1 rounded-full border text-[11px] font-semibold ${match.badgeColor}`}
                    >
                      {match.badge}
                    </span>
                  </div>
                </div>

                {match.warning && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3">
                    <FiAlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    <p className="text-xs text-amber-700 leading-relaxed">{match.warning}</p>
                  </div>
                )}

                {match.tipo === 'fila' && (
                  <button
                    type="button"
                    onClick={() => sair(match.id, match.title)}
                    className="mt-3 text-xs font-semibold text-red-600 hover:underline"
                  >
                    Sair da lista de espera
                  </button>
                )}

                {match.tipo === 'concluida' && avaliando !== match.id && (
                  <button
                    type="button"
                    onClick={() => setAvaliando(match.id)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    <FiAward className="w-3.5 h-3.5" />
                    Avaliar esta partida
                  </button>
                )}

                {avaliando === match.id && (
                  <form onSubmit={enviarAvaliacao} className="mt-4 flex flex-wrap items-end gap-3 rounded-xl bg-slate-50 p-4">
                    <label className="text-xs font-semibold text-slate-600">
                      Nota
                      <select value={nota} onChange={(e) => setNota(e.target.value)} className="mt-1 block h-9 rounded-lg border border-slate-200 bg-white px-2 text-sm">
                        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'estrela' : 'estrelas'}</option>)}
                      </select>
                    </label>
                    <label className="flex-1 min-w-48 text-xs font-semibold text-slate-600">
                      Comentário (opcional)
                      <input value={comentario} onChange={(e) => setComentario(e.target.value)} maxLength={500} className="mt-1 block w-full h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm" />
                    </label>
                    <button type="submit" className="h-9 px-4 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700">Enviar avaliação</button>
                    <button type="button" onClick={() => setAvaliando(null)} className="h-9 px-3 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-100">Cancelar</button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ===================== SIDEBAR DIREITA ===================== */}
      <aside className="w-full lg:w-80 shrink-0">
        <div className="sticky top-8 space-y-6">
          {/* Indicadores semanais */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
                <FiTrendingUp className="w-4 h-4 text-blue-600" />
                Indicadores Semanais
              </h2>
              <button
                type="button"
                className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-700"
              >
                {weeklyIndicator.month}
                <FiChevronDown className="w-3 h-3" />
              </button>
            </div>

            {indicatorOpen && (
              <div className="rounded-xl bg-blue-600 text-white p-4 relative">
                <button
                  type="button"
                  onClick={() => setIndicatorOpen(false)}
                  className="absolute top-2 right-2 text-blue-200 hover:text-white"
                  aria-label="Fechar"
                >
                  <FiX className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5 mb-2">
                  <FiZap className="w-3.5 h-3.5" />
                  <h3 className="text-sm font-bold">{weeklyIndicator.title}</h3>
                </div>
                <p className="text-xs text-blue-100 leading-relaxed mb-3">
                  {weeklyIndicator.message}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold">{weeklyIndicator.price}</span>
                  <span className="px-2 py-0.5 rounded-md bg-blue-700/60 text-[10px] font-semibold uppercase">
                    {weeklyIndicator.tag}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={garantirVaga}
                  disabled={!eventoComVaga}
                  className="w-full h-9 rounded-lg bg-white text-blue-700 text-xs font-bold hover:bg-blue-50 transition-all"
                >
                  Garantir Minha Vaga
                </button>
              </div>
            )}
          </div>

          {/* Resumo do mês */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <FiAward className="w-4 h-4 text-emerald-600" />
                Resumo do Mês
              </h2>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                {weeklyIndicator.month}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span className="text-xs text-slate-500">{monthSummary.label}</span>
              <span className="text-2xl font-bold text-slate-900">{monthSummary.value}</span>
            </div>
          </div>

          {/* Grupos */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
              <FiUsers className="w-4 h-4 text-blue-600" />
              Seus Grupos
            </h2>
            <div className="space-y-3">
              {groups.map((g) => (
                <div
                  key={g.name}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50 transition-all cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-blue-700">
                    {g.name}
                  </span>
                  <div className="flex -space-x-2">
                    {g.members.map((m) => (
                      <span
                        key={m}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white text-[9px] font-bold ring-2 ring-white"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </aside>
    </div>
  );
}

export default MinhasAtividadesAtleta;
