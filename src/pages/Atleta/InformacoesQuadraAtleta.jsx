import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { Carregando, MensagemErro, Vazio } from '../../components/ui/Estados';
import { getUsuarioLogado } from '../../services/authService';
import { buscarEvento, cancelarInscricao, inscrever, minhasFilas, minhasInscricoes, perfilPublico } from '../../services/esporteService';
import { formatarData, formatarDinheiro, formatarHora, GENEROS, iniciais, NIVEIS } from '../../utils/formatar';
import {
    FiCheckCircle,
    FiCalendar,
    FiMapPin,
    FiUsers,
    FiLock,
    FiInfo,
    FiShield,
} from 'react-icons/fi';
import {
    FaVolleyball,
    FaSquareParking,
    FaShower,
    FaDroplet,
    FaQrcode,
    FaPix,
    FaStar,
} from 'react-icons/fa6';

export function InformacoesQuadraAtleta() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const usuario = getUsuarioLogado();
    const [evento, setEvento] = useState(null);
    const [inscricao, setInscricao] = useState(null);
    const [posicaoFila, setPosicaoFila] = useState(null);
    const [organizador, setOrganizador] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');
    const [mensagem, setMensagem] = useState('');

    const [versao, setVersao] = useState(0); // muda para recarregar os dados

    // Carrega a partida do endereço (?evento=ID) ou a próxima partida do atleta
    useEffect(() => {
      async function carregar() {
          try {
              const todas = await minhasInscricoes();
              let id = searchParams.get('evento');
              if (!id) {
                  const proximas = await minhasInscricoes({ periodo: 'proximas' });
                  id = proximas.data.find((i) => i.status !== 'CANCELADO')?.eventoId;
              }
              if (!id) return;

              const [resposta, filas] = await Promise.all([buscarEvento(id), minhasFilas()]);
              setEvento(resposta.data);
              setInscricao(todas.data.find((i) => i.eventoId === Number(id) && i.status !== 'CANCELADO') || null);
              setPosicaoFila(filas.data.find((f) => f.eventoId === Number(id))?.posicao || null);
              const perfil = await perfilPublico(resposta.data.organizadorId);
              setOrganizador(perfil.data);
          } catch (err) {
              setErro(err.message);
          } finally {
              setCarregando(false);
          }
      }

      carregar();
    }, [searchParams, versao]);

    async function participar() {
        try {
            const resposta = await inscrever(evento.id);
            setMensagem(resposta.posicao ? `Partida lotada: você entrou na lista de espera (${resposta.posicao}º).` : 'Inscrição confirmada!');
            setVersao(versao + 1);
        } catch (err) {
            setMensagem(err.message);
        }
    }

    async function desistir() {
        if (!window.confirm('Deseja cancelar sua inscrição nesta partida?')) return;
        try {
            await cancelarInscricao(inscricao.id);
            setMensagem('Inscrição cancelada.');
            setVersao(versao + 1);
        } catch (err) {
            setMensagem(err.message);
        }
    }

    if (carregando || erro || !evento) {
        return (
            <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
                <Header />
                <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full">
                    {carregando && <Carregando />}
                    {erro && <MensagemErro mensagem={erro} />}
                    {!carregando && !erro && <Vazio texto="Você ainda não tem partidas. Veja as vagas abertas em Minhas Atividades." />}
                </main>
                <Footer />
            </div>
        );
    }

    const local = evento.local || {};
    const enderecoCompleto = `${local.endereco}${local.bairro ? ` - ${local.bairro}` : ''}, ${local.cidade}`;
    const mapa = encodeURIComponent(`${local.nome}, ${enderecoCompleto}`);
    const confirmado = inscricao && ['CONFIRMADO', 'PRESENTE'].includes(inscricao.status);

    // Na visão do atleta a API mostra só ele mesmo e o organizador (a lista completa é do organizador)
    const atletasConfirmados = [
        confirmado && {
            id: String(inscricao.id).padStart(2, '0'),
            initials: iniciais(usuario.nome),
            name: usuario.nome,
            role: usuario.vinculo === 'MENSALISTA' ? 'Atleta Mensalista' : 'Atleta Avulso',
            badge: 'VOCÊ',
            badgeColor: 'bg-emerald-700 text-white',
            position: usuario.posicao || '—',
            status: inscricao.status === 'PRESENTE' ? 'Check-in feito' : 'Vaga Confirmada',
            payment: formatarDinheiro(evento.preco),
            isUser: true,
        },
        {
            id: 'ORG',
            initials: iniciais(evento.organizador?.nome),
            name: evento.organizador?.nome,
            role: 'Coordenador da Partida',
            badge: 'ORG',
            badgeColor: 'bg-blue-100 text-blue-700',
            position: 'Organizador',
            status: 'Confirmado',
            payment: 'Isento',
            isUser: false,
        },
    ].filter(Boolean);

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
            {/* Header Importada */}
            <Header />

            {/* Área Principal */}
            <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
                {/* Breadcrumb */}
                <nav className="text-xs text-slate-400 flex items-center gap-2">
                    <span onClick={() => navigate('/atleta/atividades')} className="hover:text-slate-600 cursor-pointer">Minhas Atividades</span>
                    <span>›</span>
                    <span className="hover:text-slate-600 cursor-pointer">{evento.titulo}</span>
                    <span>›</span>
                    <span className="font-semibold text-slate-700">
                        Comprovante & Detalhes da Partida
                    </span>
                </nav>

                {/* Banner Verde de Confirmação */}
                <section className="rounded-2xl bg-gradient-to-r from-emerald-900 via-emerald-700 to-emerald-500 p-6 text-white shadow-sm flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0 mt-1">
                        <FiCheckCircle className="w-5 h-5 text-emerald-200" />
                    </div>

                    <div className="space-y-2.5">
                        <h2 className="text-xl font-bold leading-tight">
                            {confirmado ? 'Inscrição Confirmada & Garantida!' : posicaoFila ? 'Você está na lista de espera' : 'Inscrições abertas para esta partida'}
                        </h2>

                        <div>
                            <span className="inline-block bg-white text-emerald-900 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                                {confirmado ? `VAGA ASSEGURADA #${String(inscricao.id).padStart(2, '0')}` : evento.lotado ? 'PARTIDA LOTADA' : `${evento.vagasDisponiveis} VAGAS ABERTAS`}
                            </span>
                        </div>

                        <p className="text-sm text-emerald-50 max-w-2xl leading-relaxed">
                            Olá, {usuario.nome.split(' ')[0]}!{' '}
                            {confirmado
                                ? `Sua vaga para ${evento.titulo} está confirmada.`
                                : posicaoFila
                                    ? `Você é o ${posicaoFila}º da fila. Se alguém desistir, sua vaga é confirmada automaticamente.`
                                    : 'Garanta sua vaga nesta partida.'}
                        </p>

                        {mensagem && <p className="text-sm font-semibold text-white">{mensagem}</p>}
                        {evento.status === 'ATIVO' && !posicaoFila && (
                            <button
                                type="button"
                                onClick={confirmado ? desistir : participar}
                                className="bg-white text-emerald-900 text-xs font-bold px-4 py-2 rounded-lg hover:bg-emerald-50 cursor-pointer">
                                {confirmado ? 'Cancelar minha inscrição' : evento.lotado ? 'Entrar na lista de espera' : 'Garantir minha vaga'}
                            </button>
                        )}

                        <div className="pt-1 space-y-1 text-xs text-emerald-100/90">
                            <div className="flex items-center gap-2">
                                <FaQrcode className="w-3.5 h-3.5" />
                                <span>Código: AP-{evento.id}-{inscricao?.id || '—'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FiMapPin className="w-3.5 h-3.5" />
                                <span>{inscricao?.status === 'PRESENTE' ? 'Check-in feito' : 'Check-in feito pelo organizador no local'}</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Card Principal de Resumo da Partida */}
                <section className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-6">
                    {/* Cabeçalho do Card */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                                <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-600">
                                    {evento.categoria?.nome}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-600">
                                    Nível {NIVEIS[evento.nivel]}
                                </span>
                                <span className="text-slate-400">
                                    {GENEROS[evento.genero]} • {local.tipo}
                                </span>
                            </div>

                            <h1 className="text-2xl font-bold text-slate-900">
                                {evento.titulo}
                            </h1>
                        </div>

                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-600 self-start">
                            <FiLock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{confirmado ? 'Inscrição Confirmada' : posicaoFila ? 'Na lista de espera' : 'Você não está inscrito'}</span>
                        </div>
                    </div>

                    {/* Grid de 4 Informações Rápidas */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Data & Horário */}
                        <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-600 uppercase">
                                <FiCalendar className="w-3.5 h-3.5" />
                                <span>DATA & HORÁRIO</span>
                            </div>
                            <p className="text-sm font-bold text-slate-900">{formatarData(evento.dataHora)}</p>
                            <p className="text-xs text-slate-500">{formatarHora(evento.dataHora)} às {formatarHora(evento.fimEm)} • {evento.duracaoMin} min</p>
                        </div>

                        {/* Local & Quadra */}
                        <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-600 uppercase">
                                <FiMapPin className="w-3.5 h-3.5" />
                                <span>LOCAL & QUADRA</span>
                            </div>
                            <p className="text-sm font-bold text-slate-900">
                                {local.nome}
                            </p>
                            <p className="text-xs font-medium text-emerald-600">
                                {local.tipo} • {local.cidade}
                            </p>
                            <p className="text-[11px] text-slate-400 leading-snug">
                                {local.endereco}{local.bairro ? ` - ${local.bairro}` : ''}
                            </p>
                        </div>

                        {/* Taxa de Rateio */}
                        <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase">
                                <FaPix className="w-3.5 h-3.5 text-emerald-600" />
                                <span>TAXA DE RATEIO</span>
                            </div>
                            <div className="flex items-baseline gap-1.5">
                                <p className="text-sm font-bold text-slate-900">{formatarDinheiro(evento.preco)}</p>
                                <span className="text-[11px] text-slate-400">/ atleta</span>
                            </div>
                            <p className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                                <FiCheckCircle className="w-3 h-3" /> {confirmado ? 'Vaga confirmada' : 'Pague no local'}
                            </p>
                            <p className="text-[11px] text-slate-400">Valor combinado com o organizador</p>
                        </div>

                        {/* Quadro de Vagas */}
                        <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 space-y-1.5">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase">
                                <FiUsers className="w-3.5 h-3.5" />
                                <span>QUADRO DE VAGAS</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-bold text-slate-900">{evento.vagasOcupadas} / {evento.vagasTotal} Vagas</p>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${evento.lotado ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                    {evento.lotado ? 'Lotada' : 'Abertas'}
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Seção Intermediária: Quadra & Instalações (Esq) + Localização GPS (Dir) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    {/* Coluna Esquerda (2/3) */}
                    <section className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-6">
                        <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                            <FaVolleyball className="w-4 h-4 text-emerald-600" />
                            <h2>A Quadra & Instalações</h2>
                        </div>

                        {/* Foto do Local com Overlay */}
                        <div className="relative h-56 w-full rounded-xl overflow-hidden bg-slate-800">
                            <img
                                src={local.fotoUrl || evento.imagemUrl}
                                alt={local.nome}
                                className="w-full h-full object-cover opacity-85"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

                            <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                                <div>
                                    <h3 className="text-white font-bold text-sm">
                                        {local.nome}
                                    </h3>
                                    <p className="text-slate-200 text-xs">
                                        Capacidade para {local.capacidade} pessoas • {formatarDinheiro(local.precoHora)}/hora
                                    </p>
                                </div>

                                <span className="inline-block bg-emerald-600/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md self-start sm:self-auto">
                                    {local.tipo?.toUpperCase()}
                                </span>
                            </div>
                        </div>

                        {/* Comodidades Inclusas */}
                        <div className="space-y-3">
                            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                COMODIDADES INCLUSAS NA TAXA
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {(local.comodidades || []).map((item) => {
                                    const Icone = /estacion/i.test(item) ? FaSquareParking : /vesti|chuveiro/i.test(item) ? FaShower : /bebedouro|água/i.test(item) ? FaDroplet : FaVolleyball;
                                    return (
                                        <div key={item} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                                            <Icone className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                                            <div>
                                                <p className="text-xs font-bold text-slate-800">
                                                    {item}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                                {!local.comodidades?.length && <p className="text-xs text-slate-500">Nenhuma comodidade cadastrada.</p>}
                            </div>
                        </div>

                        {/* Regras de Partida & Políticas */}
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2.5">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                                <FiInfo className="w-4 h-4 text-slate-500" />
                                <h3>Regras de Partida & Políticas de Convivência</h3>
                            </div>

                            <ul className="space-y-1.5 text-[11px] text-slate-600 leading-relaxed">
                                <li>
                                    <strong className="text-slate-800">Sobre a partida:</strong>{' '}
                                    {evento.descricao}
                                </li>
                                {evento.regras && (
                                    <li>
                                        <strong className="text-slate-800">Regras:</strong>{' '}
                                        {evento.regras}
                                    </li>
                                )}
                            </ul>
                        </div>
                    </section>

                    {/* Coluna Direita (1/3): Localização em GPS */}
                    <aside className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-4">
                        <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                            <FiMapPin className="w-4 h-4 text-blue-600" />
                            <h2>Localização do Ginásio</h2>
                        </div>

                        {/* Mapa Interativo com Coordenadas Chumbadas */}
                        <div className="relative h-48 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                            <iframe
                                title="Localização GPS do Ginásio"
                                src={`https://maps.google.com/maps?q=${mapa}&z=16&output=embed`}
                                className="w-full h-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>

                        <div className="space-y-1">
                            <p className="text-xs font-bold text-slate-900">
                                {local.nome}
                            </p>
                            <p className="text-[11px] text-slate-500">
                                {enderecoCompleto}
                            </p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${mapa}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block pt-1 text-[11px] font-semibold text-emerald-600 hover:text-emerald-700">
                                Abrir rota no GPS ›
                            </a>
                        </div>
                    </aside>
                </div>

                {/* Lista de Atletas Confirmados */}
                <section className="lg:w-2/3 bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-base font-bold text-slate-900">
                                Atletas Confirmados
                            </h2>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                                {evento.vagasOcupadas} / {evento.vagasTotal}
                            </span>
                        </div>
                        <p className="text-xs text-slate-400">
                            Visualização Somente Leitura • A lista completa fica com o organizador
                        </p>
                    </div>

                    {/* Tabela Responsiva */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400">
                                    <th className="py-3 px-3">#</th>
                                    <th className="py-3 px-3">Atleta</th>
                                    <th className="py-3 px-3">Posição / Especialidade</th>
                                    <th className="py-3 px-3">Status Check-in</th>
                                    <th className="py-3 px-3 text-right">Rateio</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-xs">
                                {atletasConfirmados.map((athlete) => (
                                    <tr
                                        key={athlete.id}
                                        className={
                                            athlete.isUser
                                                ? 'bg-emerald-50/70'
                                                : 'hover:bg-slate-50/70 transition-colors'
                                        }>
                                        <td className="py-3.5 px-3 font-semibold text-slate-400">
                                            {athlete.id}
                                        </td>
                                        <td className="py-3.5 px-3">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                                                        athlete.isUser
                                                            ? 'bg-emerald-700 text-white'
                                                            : 'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    {athlete.initials}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="font-bold text-slate-800">
                                                            {athlete.name}
                                                        </span>
                                                        {athlete.badge && (
                                                            <span
                                                                className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${athlete.badgeColor}`}>
                                                                {athlete.badge}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {athlete.role && (
                                                        <p className="text-[11px] text-emerald-700 font-medium">
                                                            {athlete.role}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-3 text-slate-600">
                                            {athlete.position}
                                        </td>
                                        <td className="py-3.5 px-3">
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-700">
                                                <FiCheckCircle className="w-3 h-3" />
                                                {athlete.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-3 text-right font-semibold text-emerald-600">
                                            {athlete.payment}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Rodapé do Card: Organizador */}
                    <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                            {iniciais(evento.organizador?.nome)}
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-slate-900">
                                    {evento.organizador?.nome}
                                </span>
                                <FiShield className="w-3.5 h-3.5 text-emerald-600" />
                            </div>
                            <p className="text-[11px] text-slate-500 flex items-center gap-1">
                                <FaStar className="w-3 h-3 text-amber-400" />
                                <span>{organizador?.estatisticas?.mediaAvaliacao ?? '—'} ({organizador?.estatisticas?.eventosOrganizados ?? 0} partidas organizadas)</span>
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer Importado */}
            <Footer />
        </div>
    );
}

export default InformacoesQuadraAtleta;
