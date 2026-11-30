import { useState } from 'react';
import {
  FiCalendar, FiClock, FiMapPin, FiUsers, FiCheck, FiCheckCircle,
  FiAlertTriangle, FiChevronDown, FiChevronRight, FiBell, FiTrendingUp,
  FiAward, FiDollarSign, FiZap, FiInfo, FiEye, FiList, FiX, FiSearch,
} from 'react-icons/fi';
import { FaFutbol, FaVolleyball, FaBasketball } from 'react-icons/fa6';

/* ------------------------------------------------------------------ */
/*  DADOS MOCKADOS                                                     */
/* ------------------------------------------------------------------ */

const tabs = ['Todas', 'Confirmadas', 'Na Fila de Espera', 'Concluídas'];

const upcomingMatch = {
  id: 101,
  sport: 'Futebol Society',
  sportIcon: FaFutbol,
  title: 'Pelada Noturna de Quinta – Futebol Society',
  day: '16',
  month: 'OUT',
  capacity: '16/16',
  timeLabel: 'Hoje, 20:00 – 21:30',
  location: 'Arena Parque Sul – Quadra 1 (Grama Sintética Pro)',
  progress: 100,
  progressNote: '100% preenchido (sem vagas remanescentes)',
  confirmedCount: 3,
  organizer: 'Luísão Mendes',
  organizerStatus: 'Já sabe',
  amount: 'R$ 25,00',
  amountStatus: 'Paga já',
};

const scheduledMatches = [
  {
    id: 102,
    sport: 'Beach Tennis',
    sportIcon: FaVolleyball,
    title: 'Beach Tennis Misto – Duplas Intermediárias',
    timeLabel: 'Sábado, 09:00 – 10:30',
    location: 'Arena Vila do Abraço – Quadra 2',
    warning:
      'Se o perfil de treino não for verificado automaticamente, o vaga será confirmada automaticamente e você receberá um aviso por e-mail. (Dependendo do dia, a confirmação pode levar até 24h).',
    action: 'Ver Previsão Fixa',
    badge: '2 vagas disponíveis',
    badgeColor: 'text-blue-600 bg-blue-50 border-blue-200',
  },
  {
    id: 103,
    sport: 'Vôlei',
    sportIcon: FaBasketball,
    title: 'Vôlei de Quadra 6x6 – Nível Avançado',
    timeLabel: 'Terça-feira, 21:30 – 23:00',
    location: 'Clube Central Esportivo – Quadra Coberta',
    action: 'Ver Escalação',
    badge: '12 confirmações / 12',
    badgeColor: 'text-blue-600 bg-blue-50 border-blue-200',
  },
];

const weeklyIndicator = {
  month: 'Agosto',
  title: 'Vaga Liberada no Beach Tennis!',
  message:
    "Mariana Costa abriu 1 vaga no grupo 'Pelada de Quinta' (Terça 19:30).",
  price: 'R$ 20,00',
  tag: 'Lista-mestra',
};

const monthSummary = { label: 'Partidas Jogadas', value: 8 };

const groups = [
  { name: "Grupo 'Pelada dos Amigos'", members: ['JM', 'AL', 'RC', '+5'] },
];

/* ------------------------------------------------------------------ */
/*  COMPONENTE                                                         */
/* ------------------------------------------------------------------ */

export function MinhasAtividadesAtleta() {
  const [activeTab, setActiveTab] = useState('Todas');
  const [reminderOn, setReminderOn] = useState(true);
  const [indicatorOpen, setIndicatorOpen] = useState(true);

  return (
    <div className="flex gap-8">
      {/* ===================== CONTEÚDO PRINCIPAL ===================== */}
      <div className="flex-1 min-w-0">
        {/* Cabeçalho da página */}
        <div className="flex items-start justify-between mb-6">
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
            className="shrink-0 h-10 px-4 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 transition-all shadow-sm flex items-center gap-2"
          >
            <FiZap className="w-4 h-4" />
            Explorar Novos Horários
          </button>
        </div>

        {/* Abas + modo de visualização */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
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

        {/* ============ PRÓXIMA PARTIDA IMEDIATA ============ */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <FiCalendar className="w-4 h-4 text-blue-600" />
            Próxima Partida Imediata
          </h2>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wide">
            <FiZap className="w-3 h-3" />
            Começa em 04 min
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
                {['JM', 'AL', 'RC'].map((ini) => (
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
                  {upcomingMatch.confirmedCount} campos confirmados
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

        {/* ============ OUTRAS PARTIDAS AGENDADAS ============ */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <FiCalendar className="w-4 h-4 text-blue-600" />
            Outras Partidas Agendadas
          </h2>
          <span className="text-xs font-medium text-slate-500">3 partidas ativas</span>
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
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                        <FiCheck className="w-3 h-3" />
                        Confirmada
                      </span>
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
              </div>
            );
          })}
        </div>
      </div>

      {/* ===================== SIDEBAR DIREITA ===================== */}
      <aside className="w-80 shrink-0">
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

          {/* Notificações a checar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
              <FiBell className="w-4 h-4 text-amber-500" />
              Notificações a Checar
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Você tem atualizações de escalação e confirmações pendentes que precisam
              da sua atenção antes da próxima rodada.
            </p>
            <button
              type="button"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              <FiEye className="w-3.5 h-3.5" />
              Ver todas
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default MinhasAtividadesAtleta;
