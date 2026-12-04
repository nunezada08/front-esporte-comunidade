import { useEffect, useState } from 'react';
import { Search, Calendar, MapPin, CheckCircle2, UserMinus, Users, Clock } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Avatar from '../../components/ui/Avatar';
import { Carregando, MensagemErro, Vazio } from '../../components/ui/Estados';
import { cancelarInscricao, fazerCheckin, filaDoEvento, inscritosDoEvento, meusEventos } from '../../services/esporteService';
import { formatarData, formatarHora } from '../../utils/formatar';

// Posição usada enquanto o endereço do local não é encontrado no mapa
const POSICAO_PADRAO = [-23.614, -46.707];

const STATUS = {
  CONFIRMADO: { texto: 'Confirmado', cor: 'bg-emerald-100 text-emerald-700' },
  PRESENTE: { texto: 'Presente', cor: 'bg-blue-100 text-blue-700' },
  AUSENTE: { texto: 'Ausente', cor: 'bg-orange-100 text-orange-700' },
  CANCELADO: { texto: 'Cancelado', cor: 'bg-slate-100 text-slate-500' },
};

export default function ParticipantesOrganizador() {
  const [activeTab, setActiveTab] = useState('confirmados');
  const [eventos, setEventos] = useState([]);
  const [eventoId, setEventoId] = useState('');
  const [inscritos, setInscritos] = useState([]);
  const [resumo, setResumo] = useState(null);
  const [fila, setFila] = useState([]);
  const [posicao, setPosicao] = useState(POSICAO_PADRAO);
  const [filtro, setFiltro] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [versao, setVersao] = useState(0); // muda para recarregar a lista

  // 1) Eventos do organizador: começa pelo próximo evento ativo
  useEffect(() => {
    async function carregarEventos() {
      try {
        const resposta = await meusEventos();
        const lista = resposta.data;
        setEventos(lista);
        const futuros = lista.filter((e) => e.status === 'ATIVO' && new Date(e.fimEm) > new Date());
        const proximo = futuros[futuros.length - 1] || lista[0];
        setEventoId(proximo ? String(proximo.id) : '');
        if (!proximo) setCarregando(false);
      } catch (err) {
        setErro(err.message);
        setCarregando(false);
      }
    }
    carregarEventos();
  }, []);

  // 2) Inscritos e lista de espera do evento escolhido
  useEffect(() => {
    if (!eventoId) return;
    async function carregarInscritos() {
      try {
        const [resposta, espera] = await Promise.all([inscritosDoEvento(eventoId), filaDoEvento(eventoId)]);
        setInscritos(resposta.data);
        setResumo(resposta.resumo);
        setFila(espera.data);
      } catch (err) {
        setErro(err.message);
      } finally {
        setCarregando(false);
      }
    }
    carregarInscritos();
  }, [eventoId, versao]);

  const evento = eventos.find((e) => String(e.id) === eventoId);

  // 3) Procura o endereço do local no OpenStreetMap para centralizar o mapa
  useEffect(() => {
    if (!evento?.local) return;
    const endereco = `${evento.local.endereco}, ${evento.local.cidade}`;
    fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(endereco)}`)
      .then((resposta) => resposta.json())
      .then((lugares) => setPosicao(lugares[0] ? [Number(lugares[0].lat), Number(lugares[0].lon)] : POSICAO_PADRAO))
      .catch(() => setPosicao(POSICAO_PADRAO));
  }, [evento?.local]);

  async function marcarPresenca(inscricao) {
    setMensagem('');
    try {
      await fazerCheckin(inscricao.id);
      setMensagem(`Presença de ${inscricao.usuario.nome} registrada.`);
      setVersao(versao + 1);
    } catch (err) {
      setMensagem(err.message);
    }
  }

  async function removerInscricao(inscricao) {
    if (!window.confirm(`Cancelar a inscrição de ${inscricao.usuario.nome}? O 1º da fila será promovido.`)) return;
    setMensagem('');
    try {
      await cancelarInscricao(inscricao.id);
      setMensagem(`Inscrição de ${inscricao.usuario.nome} cancelada.`);
      setVersao(versao + 1);
    } catch (err) {
      setMensagem(err.message);
    }
  }

  const ativos = inscritos.filter((i) => i.status !== 'CANCELADO');
  const texto = filtro.toLowerCase();
  const confirmadosFiltrados = ativos.filter((i) => i.usuario.nome.toLowerCase().includes(texto));
  const filaFiltrada = fila.filter((f) => f.usuario.nome.toLowerCase().includes(texto));
  const presentes = resumo?.presentes || 0;
  const ocupacao = resumo ? Math.round(((resumo.confirmados + presentes) / resumo.vagasTotal) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Header />

      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-6">

          {/* Breadcrumb e escolha do evento */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="text-sm text-slate-500">
              Atividades &gt; <span className="text-slate-800 font-medium">{evento?.titulo || 'Participantes'}</span>
            </div>
            <select
              value={eventoId}
              onChange={(e) => { setEventoId(e.target.value); setMensagem(''); }}
              aria-label="Escolher evento"
              className="w-full sm:w-auto max-w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
              {eventos.map((e) => (
                <option key={e.id} value={e.id}>
                  {formatarData(e.dataHora, { day: '2-digit', month: '2-digit' })} • {e.titulo} {e.status !== 'ATIVO' ? `(${e.status.toLowerCase()})` : ''}
                </option>
              ))}
            </select>
          </div>

          {carregando && <Carregando />}
          {erro && <MensagemErro mensagem={erro} />}
          {!carregando && !erro && !evento && <Vazio texto="Você ainda não criou nenhum evento." />}

          {evento && resumo && (
            <>
              {/* Card Principal do Evento */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col lg:flex-row justify-between gap-6">
                <div className="space-y-4 flex-1">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div> {evento.status}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold">
                      <Users size={12} /> {resumo.confirmados + presentes}/{resumo.vagasTotal} Vagas
                    </span>
                    {evento.categoria && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ backgroundColor: evento.categoria.cor }}>
                        {evento.categoria.nome}
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold text-slate-900">{evento.titulo}</h1>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1"><Calendar size={16} /> {formatarData(evento.dataHora)} • {formatarHora(evento.dataHora)} – {formatarHora(evento.fimEm)}</span>
                    <span className="flex items-center gap-1"><MapPin size={16} /> {evento.local?.nome} • {evento.local?.endereco}</span>
                  </div>

                  {/* Barra de ocupação */}
                  <div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.min(ocupacao, 100)}%` }} />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{ocupacao}% das vagas preenchidas</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-2">
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 font-medium mb-1">Check-in Realizado</p>
                      <p className="text-xl font-bold text-emerald-600">{presentes} <span className="text-sm text-slate-400 font-normal">/ {resumo.confirmados + presentes}</span></p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 font-medium mb-1">Lista de Espera</p>
                      <p className="text-xl font-bold text-orange-500">{resumo.naListaEspera} <span className="text-sm text-slate-400 font-normal">atletas</span></p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 font-medium mb-1">Cancelamentos</p>
                      <p className="text-xl font-bold text-slate-600">{resumo.cancelados}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-100 min-w-[250px] flex flex-col justify-center">
                  <p className="text-xs text-emerald-700 font-semibold mb-2 uppercase tracking-wider">Presença em Quadra</p>
                  <p className="text-3xl font-bold text-emerald-800">{presentes}</p>
                  <p className="text-sm text-emerald-700">atletas no local</p>
                  <p className="text-xs text-slate-500 mt-3">O check-in abre 1h antes do início e vai até o fim da partida.</p>
                </div>
              </div>

              {mensagem && <p className="text-sm font-medium text-blue-700 bg-blue-50 border border-blue-100 rounded-xl px-4 py-2">{mensagem}</p>}

              {/* Grid Principal */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Coluna Esquerda: Lista */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    {/* Tabs */}
                    <div className="flex border-b border-slate-200 px-4 pt-4 gap-6">
                      <button
                        onClick={() => setActiveTab('confirmados')}
                        className={`pb-3 text-sm font-medium border-b-2 flex items-center gap-2 cursor-pointer ${activeTab === 'confirmados' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                      >
                        Participantes Confirmados <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-xs">{ativos.length}</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('espera')}
                        className={`pb-3 text-sm font-medium border-b-2 flex items-center gap-2 cursor-pointer ${activeTab === 'espera' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                      >
                        Lista de Espera Automática <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs">{fila.length}</span>
                      </button>
                    </div>

                    {/* Filtro */}
                    <div className="p-4 border-b border-slate-100">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                          type="text"
                          value={filtro}
                          onChange={(e) => setFiltro(e.target.value)}
                          placeholder="Filtrar atleta..."
                          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" />
                      </div>
                    </div>

                    {/* Tabela de confirmados */}
                    {activeTab === 'confirmados' && (
                      confirmadosFiltrados.length === 0 ? <p className="p-6 text-sm text-slate-500">Nenhum participante inscrito.</p> : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                              <tr>
                                <th className="px-6 py-3 font-medium">Atleta</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Check-in Presença</th>
                                <th className="px-6 py-3 font-medium text-center">Ações</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {confirmadosFiltrados.map((inscricao) => (
                                <tr key={inscricao.id} className="hover:bg-slate-50/50 transition-colors">
                                  <td className="px-6 py-4 flex items-center gap-3">
                                    <Avatar nome={inscricao.usuario.nome} foto={inscricao.usuario.fotoUrl} />
                                    <div>
                                      <p className="font-semibold text-slate-800">{inscricao.usuario.nome}</p>
                                      <p className="text-xs text-slate-500">
                                        {inscricao.usuario.posicao || 'Sem posição'} • {inscricao.usuario.vinculo === 'MENSALISTA' ? 'Mensalista' : 'Avulso'}
                                      </p>
                                    </div>
                                  </td>
                                  <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS[inscricao.status]?.cor}`}>
                                      {STATUS[inscricao.status]?.texto || inscricao.status}
                                    </span>
                                  </td>
                                  <td className="px-6 py-4">
                                    {inscricao.status === 'PRESENTE' ? (
                                      <span className="inline-flex items-center gap-1.5 bg-emerald-800 text-white px-3 py-1.5 rounded-full text-xs font-medium">
                                        <CheckCircle2 size={14} /> Presente {formatarHora(inscricao.checkinEm)}
                                      </span>
                                    ) : (
                                      <button
                                        onClick={() => marcarPresenca(inscricao)}
                                        disabled={inscricao.status !== 'CONFIRMADO'}
                                        className="flex items-center gap-1.5 bg-slate-100 text-slate-600 hover:bg-slate-200 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer disabled:opacity-50">
                                        <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-400"></div> Marcar Presença
                                      </button>
                                    )}
                                  </td>
                                  <td className="px-6 py-4 text-center">
                                    {inscricao.status === 'CONFIRMADO' && (
                                      <button onClick={() => removerInscricao(inscricao)} title="Cancelar inscrição" aria-label={`Cancelar inscrição de ${inscricao.usuario.nome}`} className="text-red-400 hover:text-red-600 transition-colors cursor-pointer">
                                        <UserMinus size={18} />
                                      </button>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )
                    )}

                    {/* Lista de espera (aba) */}
                    {activeTab === 'espera' && (
                      filaFiltrada.length === 0 ? <p className="p-6 text-sm text-slate-500">Ninguém na lista de espera.</p> : (
                        <ul className="divide-y divide-slate-100">
                          {filaFiltrada.map((item) => (
                            <li key={item.id} className="px-6 py-4 flex items-center gap-3">
                              <span className="text-xs font-bold text-slate-400 w-6">{item.posicao}º</span>
                              <Avatar nome={item.usuario.nome} foto={item.usuario.fotoUrl} />
                              <div className="flex-1">
                                <p className="font-semibold text-slate-800">{item.usuario.nome}</p>
                                <p className="text-xs text-slate-500">{item.usuario.posicao || 'Sem posição'}</p>
                              </div>
                              <span className="text-xs text-slate-500">Entrou em {formatarData(item.dataEntrada, { day: '2-digit', month: '2-digit' })} às {formatarHora(item.dataEntrada)}</span>
                            </li>
                          ))}
                        </ul>
                      )
                    )}

                    <div className="p-4 border-t border-slate-100 text-sm text-slate-500 bg-slate-50/50">
                      {resumo.confirmados} confirmados • {presentes} presentes • {resumo.cancelados} cancelados
                    </div>
                  </div>
                </div>

                {/* Coluna Direita: Lista de Espera e Mapa */}
                <div className="space-y-6">

                  {/* Lista de Espera Card */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-slate-800">Lista de Espera</h3>
                      <div className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide flex items-center gap-1">
                        <CheckCircle2 size={12} /> Promoção Automática
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-600 mb-4 border border-slate-100">
                      <strong className="text-slate-800 block mb-1">Regra de negócio ativa:</strong>
                      Se qualquer participante confirmado cancelar sua vaga, o 1º da fila é promovido automaticamente e notificado.
                    </div>

                    <div className="space-y-3">
                      {fila.length === 0 && <p className="text-sm text-slate-500">Fila vazia.</p>}
                      {fila.slice(0, 5).map((item) => (
                        <div key={item.id} className="flex items-center gap-3 p-3 bg-slate-50/80 rounded-xl border border-slate-100">
                          <div className="text-xs font-bold text-slate-400 bg-white w-6 h-6 flex items-center justify-center rounded-full shadow-sm">{item.posicao}º</div>
                          <div>
                            <p className="font-semibold text-sm text-slate-800">{item.usuario.nome}</p>
                            <p className="text-xs text-slate-500 flex items-center gap-1"><Clock size={12} /> Entrou às {formatarHora(item.dataEntrada)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mapa Card */}
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-slate-800">Local da Partida</h3>
                      <div className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">{evento.local?.tipo}</div>
                    </div>
                    <div className="w-full h-40 rounded-xl overflow-hidden">
                      <MapContainer
                        key={posicao.join(',')}
                        center={posicao}
                        zoom={15}
                        scrollWheelZoom={false}
                        className="h-full w-full"
                      >
                        <TileLayer
                          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={posicao}>
                          <Popup>{evento.local?.nome}</Popup>
                        </Marker>
                      </MapContainer>
                    </div>
                    <p className="text-sm text-slate-600 font-medium mt-3">{evento.local?.nome} • {evento.local?.bairro}, {evento.local?.cidade}</p>
                  </div>

                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
