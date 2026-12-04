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

    const [versao, setVersao] = useState(0); 
    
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
            <div className="min-h-screen flex flex-col bg-[#f6f9fb] text-[#263746]">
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
    const atletasConfirmados = [
        confirmado && {
            id: String(inscricao.id).padStart(2, '0'),
            initials: iniciais(usuario.nome),
            name: usuario.nome,
            role: usuario.vinculo === 'MENSALISTA' ? 'Atleta Mensalista' : 'Atleta Avulso',
            badge: 'VOCÊ',
            badgeColor: 'bg-[#007d57] text-white',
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
            badgeColor: 'bg-[#e2ecff] text-[#2456b5]',
            position: 'Organizador',
            status: 'Confirmado',
            payment: 'Isento',
            isUser: false,
        },
    ].filter(Boolean);

    return (
        <div className="min-h-screen flex flex-col bg-[#f6f9fb] text-[#263746]">
            <Header />

            <main className="flex-1 p-5 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-7">
                <nav className="text-xs text-[#82909b] flex items-center gap-2">
                    <span onClick={() => navigate('/atleta/atividades')} className="hover:text-[#526575] cursor-pointer">Minhas Atividades</span>
                    <span>›</span>
                    <span className="hover:text-[#526575] cursor-pointer">{evento.titulo}</span>
                    <span>›</span>
                    <span className="font-semibold text-[#263746]">
                        Comprovante & Detalhes da Partida
                    </span>
                </nav>

                <section className="rounded-2xl bg-gradient-to-r from-[#005b45] via-[#00845d] to-[#00a66a] p-6 sm:p-7 text-white shadow-[0_10px_30px_rgba(0,120,80,0.16)] flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0 mt-1">
                        <FiCheckCircle className="w-5 h-5 text-emerald-200" />
                    </div>

                    <div className="space-y-2.5">
                        <h2 className="text-xl font-bold leading-tight">
                            {confirmado ? 'Inscrição Confirmada & Garantida!' : posicaoFila ? 'Você está na lista de espera' : 'Inscrições abertas para esta partida'}
                        </h2>

                        <div>
                            <span className="inline-block bg-white text-[#006b4f] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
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
                                className="bg-white text-[#006b4f] text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#e6f8f0] hover:shadow-md transition-all cursor-pointer">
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

                <section className="bg-white rounded-2xl border border-[#e5ecef] p-5 sm:p-6 shadow-[0_8px_28px_rgba(22,60,48,0.06)] space-y-6">
                    {/* Cabeçalho do Card */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                                <span className="px-2.5 py-0.5 rounded-md bg-[#eaf3ff] text-[#2563eb]">
                                    {evento.categoria?.nome}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-[#009b68]">
                                    Nível {NIVEIS[evento.nivel]}
                                </span>
                                <span className="text-[#82909b]">
                                    {GENEROS[evento.genero]} • {local.tipo}
                                </span>
                            </div>

                            <h1 className="text-2xl font-bold text-[#183b32]">
                                {evento.titulo}
                            </h1>
                        </div>

                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#e2e9f5] bg-[#f6f9fb] text-xs font-medium text-[#526575] self-start">
                            <FiLock className="w-3.5 h-3.5 text-[#82909b]" />
                            <span>{confirmado ? 'Inscrição Confirmada' : posicaoFila ? 'Na lista de espera' : 'Você não está inscrito'}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Data & Horário */}
                        <div className="bg-[#f3f8f6] rounded-xl p-4 border border-[#e5ecef] shadow-[0_2px_8px_rgba(22,60,48,0.025)] space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2563eb] uppercase">
                                <FiCalendar className="w-3.5 h-3.5" />
                                <span>DATA & HORÁRIO</span>
                            </div>
                            <p className="text-sm font-bold text-[#183b32]">{formatarData(evento.dataHora)}</p>
                            <p className="text-xs text-[#74838d]">{formatarHora(evento.dataHora)} às {formatarHora(evento.fimEm)} • {evento.duracaoMin} min</p>
                        </div>

                        <div className="bg-[#f3f8f6] rounded-xl p-4 border border-[#e5ecef] shadow-[0_2px_8px_rgba(22,60,48,0.025)] space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2563eb] uppercase">
                                <FiMapPin className="w-3.5 h-3.5" />
                                <span>LOCAL & QUADRA</span>
                            </div>
                            <p className="text-sm font-bold text-[#183b32]">
                                {local.nome}
                            </p>
                            <p className="text-xs font-medium text-[#009b68]">
                                {local.tipo} • {local.cidade}
                            </p>
                            <p className="text-[11px] text-[#82909b] leading-snug">
                                {local.endereco}{local.bairro ? ` - ${local.bairro}` : ''}
                            </p>
                        </div>

                        <div className="bg-[#f3f8f6] rounded-xl p-4 border border-[#e5ecef] shadow-[0_2px_8px_rgba(22,60,48,0.025)] space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#74838d] uppercase">
                                <FaPix className="w-3.5 h-3.5 text-[#009b68]" />
                                <span>TAXA DE RATEIO</span>
                            </div>
                            <div className="flex items-baseline gap-1.5">
                                <p className="text-sm font-bold text-[#183b32]">{formatarDinheiro(evento.preco)}</p>
                                <span className="text-[11px] text-[#82909b]">/ atleta</span>
                            </div>
                            <p className="text-xs font-medium text-[#009b68] flex items-center gap-1">
                                <FiCheckCircle className="w-3 h-3" /> {confirmado ? 'Vaga confirmada' : 'Pague no local'}
                            </p>
                            <p className="text-[11px] text-[#82909b]">Valor combinado com o organizador</p>
                        </div>

                        <div className="bg-[#f3f8f6] rounded-xl p-4 border border-[#e5ecef] shadow-[0_2px_8px_rgba(22,60,48,0.025)] space-y-1.5">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#74838d] uppercase">
                                <FiUsers className="w-3.5 h-3.5" />
                                <span>QUADRO DE VAGAS</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-bold text-[#183b32]">{evento.vagasOcupadas} / {evento.vagasTotal} Vagas</p>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${evento.lotado ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-[#007d57]'}`}>
                                    {evento.lotado ? 'Lotada' : 'Abertas'}
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    {/* Coluna Esquerda (2/3) */}
                    <section className="lg:col-span-2 bg-white rounded-2xl border border-[#e5ecef] p-5 sm:p-6 shadow-[0_8px_28px_rgba(22,60,48,0.06)] space-y-6">
                        <div className="flex items-center gap-2 text-[#183b32] font-bold text-base">
                            <FaVolleyball className="w-4 h-4 text-[#009b68]" />
                            <h2>A Quadra & Instalações</h2>
                        </div>

                        <div className="relative h-56 w-full rounded-2xl overflow-hidden bg-slate-800 shadow-[0_8px_24px_rgba(20,50,40,0.12)]">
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

                                <span className="inline-block bg-[#009b68]/95 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md self-start sm:self-auto">
                                    {local.tipo?.toUpperCase()}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-[11px] font-bold text-[#74838d] uppercase tracking-wider">
                                COMODIDADES INCLUSAS NA TAXA
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {(local.comodidades || []).map((item) => {
                                    const Icone = /estacion/i.test(item) ? FaSquareParking : /vesti|chuveiro/i.test(item) ? FaShower : /bebedouro|água/i.test(item) ? FaDroplet : FaVolleyball;
                                    return (
                                        <div key={item} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#f6f9fb] border border-[#e5ecef]">
                                            <Icone className="w-4 h-4 text-[#009b68] mt-0.5 shrink-0" />
                                            <div>
                                                <p className="text-xs font-bold text-[#263746]">
                                                    {item}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                                {!local.comodidades?.length && <p className="text-xs text-[#74838d]">Nenhuma comodidade cadastrada.</p>}
                            </div>
                        </div>

                        <div className="bg-[#f6f9fb] rounded-xl p-4 border border-[#e5ecef] space-y-2.5">
                            <div className="flex items-center gap-2 text-xs font-bold text-[#263746]">
                                <FiInfo className="w-4 h-4 text-[#74838d]" />
                                <h3>Regras de Partida & Políticas de Convivência</h3>
                            </div>

                            <ul className="space-y-1.5 text-[11px] text-[#526575] leading-relaxed">
                                <li>
                                    <strong className="text-[#263746]">Sobre a partida:</strong>{' '}
                                    {evento.descricao}
                                </li>
                                {evento.regras && (
                                    <li>
                                        <strong className="text-[#263746]">Regras:</strong>{' '}
                                        {evento.regras}
                                    </li>
                                )}
                            </ul>
                        </div>
                    </section>

                    <aside className="bg-white rounded-2xl border border-[#e5ecef] p-5 sm:p-6 shadow-[0_8px_28px_rgba(22,60,48,0.06)] space-y-4">
                        <div className="flex items-center gap-2 text-[#183b32] font-bold text-base">
                            <FiMapPin className="w-4 h-4 text-[#2563eb]" />
                            <h2>Localização do Ginásio</h2>
                        </div>

                        <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-slate-100 border border-[#e5ecef] shadow-inner">
                            <iframe
                                title="Localização GPS do Ginásio"
                                src={`https://maps.google.com/maps?q=${mapa}&z=16&output=embed`}
                                className="w-full h-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>

                        <div className="space-y-1">
                            <p className="text-xs font-bold text-[#183b32]">
                                {local.nome}
                            </p>
                            <p className="text-[11px] text-[#74838d]">
                                {enderecoCompleto}
                            </p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${mapa}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block pt-1 text-[11px] font-semibold text-[#009b68] hover:text-[#007d57]">
                                Abrir rota no GPS ›
                            </a>
                        </div>
                    </aside>
                </div>

                <section className="lg:w-2/3 bg-white rounded-2xl border border-[#e5ecef] p-5 sm:p-6 shadow-[0_8px_28px_rgba(22,60,48,0.06)] space-y-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-base font-bold text-[#183b32]">
                                Atletas Confirmados
                            </h2>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[#007d57] text-[11px] font-bold">
                                {evento.vagasOcupadas} / {evento.vagasTotal}
                            </span>
                        </div>
                        <p className="text-xs text-[#82909b]">
                            Visualização Somente Leitura • A lista completa fica com o organizador
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[680px]">
                            <thead>
                                <tr className="border-b border-[#e5ecef] text-[11px] font-semibold text-[#82909b]">
                                    <th className="py-3.5 px-3">#</th>
                                    <th className="py-3.5 px-3">Atleta</th>
                                    <th className="py-3.5 px-3">Posição / Especialidade</th>
                                    <th className="py-3.5 px-3">Status Check-in</th>
                                    <th className="py-3 px-3 text-right">Rateio</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e5ecef] text-xs">
                                {atletasConfirmados.map((athlete) => (
                                    <tr
                                        key={athlete.id}
                                        className={
                                            athlete.isUser
                                                ? 'bg-emerald-50/70'
                                                : 'hover:bg-[#f6f9fb]/70 transition-colors'
                                        }>
                                        <td className="py-3.5 px-3 font-semibold text-[#82909b]">
                                            {athlete.id}
                                        </td>
                                        <td className="py-3.5 px-3">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${athlete.isUser
                                                            ? 'bg-[#007d57] text-white'
                                                            : 'bg-[#e2ecff] text-[#2456b5]'
                                                        }`}>
                                                    {athlete.initials}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="font-bold text-[#263746]">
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
                                                        <p className="text-[11px] text-[#007d57] font-medium">
                                                            {athlete.role}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-3 text-[#526575]">
                                            {athlete.position}
                                        </td>
                                        <td className="py-3.5 px-3">
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 text-[#007d57]">
                                                <FiCheckCircle className="w-3 h-3" />
                                                {athlete.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-3 text-right font-semibold text-[#009b68]">
                                            {athlete.payment}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="pt-4 border-t border-[#e5ecef] flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs">
                            {iniciais(evento.organizador?.nome)}
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-[#183b32]">
                                    {evento.organizador?.nome}
                                </span>
                                <FiShield className="w-3.5 h-3.5 text-[#009b68]" />
                            </div>
                            <p className="text-[11px] text-[#74838d] flex items-center gap-1">
                                <FaStar className="w-3 h-3 text-amber-400" />
                                <span>{organizador?.estatisticas?.mediaAvaliacao ?? '—'} ({organizador?.estatisticas?.eventosOrganizados ?? 0} partidas organizadas)</span>
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default InformacoesQuadraAtleta;