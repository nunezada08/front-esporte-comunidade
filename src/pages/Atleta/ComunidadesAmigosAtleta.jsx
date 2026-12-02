import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, CheckCircle2, Shield, Star, Users, Calendar, ArrowRight, Trophy } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Avatar from '../../components/ui/Avatar';
import { Carregando, MensagemErro, Vazio } from '../../components/ui/Estados';
import { getUsuarioLogado } from '../../services/authService';
import { listarEventos, perfilPublico } from '../../services/esporteService';
import { formatarData, formatarHora, iniciais, NIVEIS } from '../../utils/formatar';

export default function ComunidadesAmigosAtleta() {
  const navigate = useNavigate();
  const usuario = getUsuarioLogado();
  const [activeTab, setActiveTab] = useState('grupos');
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');
  const [eventos, setEventos] = useState([]);
  const [organizadores, setOrganizadores] = useState([]);
  const [meuPerfil, setMeuPerfil] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // Comunidade = partidas abertas, organizadores e o histórico do atleta (tudo vem da API)
  useEffect(() => {
    async function carregar() {
      try {
        const [resposta, perfil] = await Promise.all([
          listarEventos({ periodo: 'futuros', status: 'ATIVO', limit: 100, ordenar: 'data' }),
          perfilPublico(usuario.id),
        ]);
        setEventos(resposta.data);
        setMeuPerfil(perfil.data);

        const ids = [...new Set(resposta.data.map((e) => e.organizadorId))];
        const perfis = await Promise.all(ids.map((id) => perfilPublico(id)));
        setOrganizadores(perfis.map((p) => p.data));
      } catch (err) {
        setErro(err.message);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [usuario.id]);

  // Filtro da busca e das modalidades
  const texto = busca.toLowerCase();
  const filtrados = eventos.filter((e) =>
    (!categoria || e.categoria?.nome === categoria) &&
    (!texto || `${e.titulo} ${e.categoria?.nome} ${e.organizador?.nome} ${e.local?.bairro}`.toLowerCase().includes(texto)));

  // Um "grupo" por modalidade, com as partidas abertas dela
  const grupos = Object.values(filtrados.reduce((acc, e) => {
    const nome = e.categoria?.nome || 'Outros';
    acc[nome] = acc[nome] || { nome, descricao: e.categoria?.descricao, cor: e.categoria?.cor, eventos: [] };
    acc[nome].eventos.push(e);
    return acc;
  }, {}));

  const modalidades = [...new Set(eventos.map((e) => e.categoria?.nome))].filter(Boolean);
  const organizadoresFiltrados = organizadores.filter((o) => !texto || `${o.nome} ${o.bairro} ${o.bio}`.toLowerCase().includes(texto));
  const ranking = [...organizadores].sort((a, b) => (b.estatisticas?.mediaAvaliacao || 0) - (a.estatisticas?.mediaAvaliacao || 0));
  const cidades = [...new Set(eventos.map((e) => e.local?.cidade))].filter(Boolean);

  const abas = [
    { id: 'grupos', texto: 'Grupos por Modalidade', icone: Shield, total: grupos.length },
    { id: 'organizadores', texto: 'Organizadores', icone: Users, total: organizadoresFiltrados.length },
    { id: 'ranking', texto: 'Ranking & Conquistas', icone: Star },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Header />

      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">

          {/* Header Hero */}
          <div className="rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-600 p-6 md:p-8 text-white shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold bg-white/10 w-fit px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
              REDE ATIVA • {cidades.slice(0, 3).join(', ').toUpperCase() || 'CARREGANDO'}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mt-4">Comunidade Esportiva & Parceiros de Treino</h1>
            <p className="text-emerald-50 max-w-2xl text-lg mt-2">
              {eventos.length} partidas abertas em {modalidades.length} modalidades, com {organizadores.length} organizadores ativos.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap border-b border-slate-200 gap-6">
            {abas.map((aba) => (
              <button
                key={aba.id}
                onClick={() => setActiveTab(aba.id)}
                className={`pb-3 text-sm font-medium border-b-2 flex items-center gap-2 cursor-pointer ${activeTab === aba.id ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
                <aba.icone size={16} /> {aba.texto}
                {aba.total !== undefined && <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full text-xs">{aba.total}</span>}
              </button>
            ))}
          </div>

          {/* Filtros */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 flex-1 w-full relative">
              <Search className="absolute left-3 text-slate-400" size={18} />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por partida, modalidade, organizador ou bairro..."
                className="w-full pl-10 pr-4 py-2 bg-transparent border-none focus:outline-none text-sm text-slate-700" />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 px-2 md:px-0">
              {['', ...modalidades].map((tag) => (
                <button
                  key={tag || 'todas'}
                  onClick={() => setCategoria(tag)}
                  className={`whitespace-nowrap px-4 py-1.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${categoria === tag ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200'}`}>
                  {tag || 'Todas'}
                </button>
              ))}
            </div>
          </div>

          {/* Grid de Conteúdo Principal */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            <div className="xl:col-span-3 space-y-6">
              {carregando && <Carregando />}
              {erro && <MensagemErro mensagem={erro} />}

              {/* Grupos por modalidade */}
              {!carregando && activeTab === 'grupos' && (
                grupos.length === 0 ? <Vazio texto="Nenhuma partida encontrada com esses filtros." /> : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {grupos.map((grupo) => {
                      const proxima = grupo.eventos[0];
                      const vagas = grupo.eventos.reduce((soma, e) => soma + e.vagasDisponiveis, 0);
                      const orgs = [...new Set(grupo.eventos.map((e) => e.organizador?.nome))];
                      return (
                        <div key={grupo.nome} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-3">
                            <span className="text-xs font-semibold px-2 py-1 rounded-md text-white" style={{ backgroundColor: grupo.cor || '#059669' }}>{grupo.nome}</span>
                            <span className="text-xs font-bold text-emerald-700">{vagas} vagas</span>
                          </div>
                          <h3 className="font-bold text-slate-800 text-lg mb-2">{proxima.titulo}</h3>
                          <p className="text-sm text-slate-500 mb-4 flex-1">{grupo.descricao}</p>

                          <div className="space-y-2 mb-4">
                            <p className="text-xs text-slate-600 flex items-center gap-1.5"><Calendar size={14} className="text-slate-400" /> {formatarData(proxima.dataHora)} • {formatarHora(proxima.dataHora)}</p>
                            <p className="text-xs text-slate-600 flex items-center gap-1.5"><MapPin size={14} className="text-slate-400" /> {proxima.local?.nome}</p>
                            <p className="text-xs text-slate-600 flex items-center gap-1.5"><Users size={14} className="text-slate-400" /> {grupo.eventos.length} partida(s) • Nível {NIVEIS[proxima.nivel]}</p>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                            <div className="flex -space-x-2">
                              {orgs.slice(0, 3).map((nome) => (
                                <div key={nome} title={nome} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">{iniciais(nome)}</div>
                              ))}
                            </div>
                            <button
                              onClick={() => navigate(`/atleta/quadra?evento=${proxima.id}`)}
                              className="px-4 py-2 rounded-lg text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1 cursor-pointer">
                              Ver partida <ArrowRight size={14} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )
              )}

              {/* Organizadores */}
              {!carregando && activeTab === 'organizadores' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {organizadoresFiltrados.map((org) => {
                    const proxima = eventos.find((e) => e.organizadorId === org.id);
                    return (
                      <div key={org.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-4 mb-3">
                          <Avatar nome={org.nome} foto={org.fotoUrl} tamanho="w-12 h-12 text-lg" />
                          <div className="flex-1">
                            <h3 className="font-bold text-slate-800 text-lg leading-tight">{org.nome}</h3>
                            <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><MapPin size={12} /> {org.bairro || 'Bairro não informado'}</p>
                          </div>
                          <span className="text-xs font-bold text-amber-500 flex items-center gap-1"><Star size={12} className="fill-amber-500" /> {org.estatisticas?.mediaAvaliacao ?? '—'}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-md">{org.estatisticas?.eventosOrganizados || 0} partidas organizadas</span>
                          <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded-md">{org.estatisticas?.totalAvaliacoes || 0} avaliações</span>
                        </div>
                        <p className="text-sm text-slate-600 italic mb-5 flex-1">{org.bio ? `"${org.bio}"` : 'Sem descrição.'}</p>
                        {proxima && (
                          <button
                            onClick={() => navigate(`/atleta/quadra?evento=${proxima.id}`)}
                            className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer">
                            <Calendar size={16} /> Próxima: {proxima.titulo}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Ranking: organizadores mais bem avaliados + histórico do atleta */}
              {!carregando && activeTab === 'ranking' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                    <h2 className="font-bold text-slate-800 flex items-center gap-2 mb-4"><Trophy size={18} className="text-amber-500" /> Organizadores mais bem avaliados</h2>
                    <ol className="space-y-3">
                      {ranking.map((org, i) => (
                        <li key={org.id} className="flex items-center gap-3">
                          <span className="w-6 text-sm font-bold text-slate-400">{i + 1}º</span>
                          <Avatar nome={org.nome} foto={org.fotoUrl} tamanho="w-8 h-8 text-xs" />
                          <span className="flex-1 text-sm font-medium text-slate-700">{org.nome}</span>
                          <span className="text-xs font-bold text-amber-500 flex items-center gap-1"><Star size={12} className="fill-amber-500" /> {org.estatisticas?.mediaAvaliacao ?? '—'}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                  <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                    <h2 className="font-bold text-slate-800 flex items-center gap-2 mb-4"><CheckCircle2 size={18} className="text-emerald-600" /> Minhas últimas partidas</h2>
                    {meuPerfil?.historico?.length ? (
                      <ul className="space-y-3">
                        {meuPerfil.historico.map((item) => (
                          <li key={item.id} className="text-sm border-b border-slate-100 pb-2">
                            <p className="font-medium text-slate-700">{item.evento?.titulo}</p>
                            <p className="text-xs text-slate-500">{formatarData(item.evento?.dataHora, { day: '2-digit', month: 'short', year: 'numeric' })} • {item.evento?.local?.nome}</p>
                          </li>
                        ))}
                      </ul>
                    ) : <p className="text-sm text-slate-500">Você ainda não jogou nenhuma partida.</p>}
                  </section>
                </div>
              )}
            </div>

            {/* Coluna Direita (Perfil) */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-center">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Meu Perfil na Comunidade</p>
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <Avatar nome={usuario.nome} foto={meuPerfil?.fotoUrl} tamanho="w-24 h-24 text-3xl" />
                  <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm">
                    <CheckCircle2 size={24} className="text-emerald-500 fill-emerald-100" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-800">{usuario.nome}</h3>
                <p className="text-sm text-slate-500 mb-1">
                  {meuPerfil?.vinculo === 'MENSALISTA' ? 'Mensalista' : 'Avulso'}{meuPerfil?.bairro ? ` • ${meuPerfil.bairro}` : ''}
                </p>
                {meuPerfil?.posicao && <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full mt-2">{meuPerfil.posicao}</span>}
                <div className="grid grid-cols-2 gap-3 mt-5 text-left">
                  <div className="bg-slate-50 rounded-xl p-3">
                    <p className="text-xl font-bold text-slate-800">{meuPerfil?.estatisticas?.partidasJogadas ?? 0}</p>
                    <p className="text-[11px] text-slate-500">Partidas jogadas</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3">
                    <p className="text-xl font-bold text-slate-800">{meuPerfil?.estatisticas?.avaliacoesFeitas ?? 0}</p>
                    <p className="text-[11px] text-slate-500">Avaliações feitas</p>
                  </div>
                </div>
                <button onClick={() => navigate('/atleta/perfil')} className="mt-4 text-sm font-medium text-emerald-700 hover:underline cursor-pointer">Editar meu perfil</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
