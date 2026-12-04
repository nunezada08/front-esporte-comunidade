import { useEffect, useState } from 'react';
import { z } from 'zod';
import { Calendar, MapPin, Plus, Pencil, Trash2, Users, Clock, X, ImagePlus, Search, Ban } from 'lucide-react';
import Botao from '../../components/ui/Botao';
import Badge from '../../components/ui/Badge';
import MinhasReservas from '../../components/MinhasReservas';
import { Carregando, MensagemErro } from '../../components/ui/Estados';
import {
    cancelarEvento, criarEvento, editarEvento, enviarImagem, excluirEvento, listarCategorias, listarLocais, meusEventos,
} from '../../services/esporteService';
import { formatarData, formatarHora, formatarDinheiro, NIVEIS, GENEROS } from '../../utils/formatar';

const VAZIO = {
    titulo: '', descricao: '', regras: '', dataHora: '', duracaoMin: '60', vagasTotal: '10', preco: '0',
    categoriaId: '', localId: '', nivel: 'LIVRE', genero: 'MISTO', imagemUrl: '',
};

const esquema = z.object({
    titulo: z.string().trim().min(3, 'O título precisa ter pelo menos 3 letras'),
    descricao: z.string().trim().min(3, 'A descrição precisa ter pelo menos 3 letras'),
    dataHora: z.string().min(1, 'Escolha a data e a hora'),
    duracaoMin: z.coerce.number().int().positive('Duração inválida').max(1440, 'Duração máxima: 24h'),
    vagasTotal: z.coerce.number().int().positive('Informe as vagas').max(500, 'Máximo de 500 vagas'),
    preco: z.coerce.number().nonnegative('Preço inválido'),
    categoriaId: z.coerce.number().int().positive('Escolha o esporte'),
    localId: z.coerce.number().int().positive('Escolha o local'),
    nivel: z.string(),
    genero: z.string(),
});

function paraInput(iso) {
    const d = new Date(iso);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
}

const campo = 'w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500';

const STATUS = {
    ATIVO: { texto: 'Ativo', cor: 'verde' },
    CANCELADO: { texto: 'Cancelado', cor: 'vermelho' },
    FINALIZADO: { texto: 'Finalizado', cor: 'cinza' },
};

function Rotulo({ texto, children }) {
    return (
        <label className="block text-xs font-semibold text-slate-600">
            {texto}
            <div className="mt-1 font-normal">{children}</div>
        </label>
    );
}

function CardEvento({ evento, onEditar, onCancelar, onExcluir }) {
    const ocupadas = evento.vagasTotal - evento.vagasDisponiveis;
    const pct = evento.vagasTotal ? Math.round((ocupadas / evento.vagasTotal) * 100) : 0;
    const status = STATUS[evento.status] || { texto: evento.status, cor: 'cinza' };
    const dataCurta = formatarData(evento.dataHora, { day: '2-digit', month: 'short' });
    const diaSemana = formatarData(evento.dataHora, { weekday: 'short' });

    return (
        <article data-testid="evento-card" className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
            <div className="relative h-40 bg-gradient-to-br from-emerald-700 to-emerald-500">
                {evento.imagemUrl ? (
                    <img src={evento.imagemUrl} alt={evento.titulo} className="h-full w-full object-cover" />
                ) : (
                    <div className="h-full w-full flex items-center justify-center text-white/80">
                        <Calendar size={40} />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute top-3 right-3">
                    <Badge cor={status.cor}>{status.texto}</Badge>
                </span>
                {evento.categoria && (
                    <span
                        className="absolute top-3 left-3 text-[11px] font-semibold px-2 py-0.5 rounded-md text-white"
                        style={{ backgroundColor: evento.categoria.cor || '#059669' }}
                    >
                        {evento.categoria.nome}
                    </span>
                )}
                <div className="absolute bottom-3 left-3 text-white text-xs font-semibold flex items-center gap-1.5">
                    <Calendar size={13} />
                    {diaSemana}, {dataCurta} às {formatarHora(evento.dataHora)}
                </div>
            </div>

            <div className="p-4 flex-1 flex flex-col gap-2">
                <h3 className="font-bold text-slate-900 leading-snug">{evento.titulo}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <MapPin size={13} className="shrink-0 text-emerald-600" />
                    <span className="truncate">{evento.local?.nome}{evento.local?.cidade ? ` • ${evento.local.cidade}` : ''}</span>
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Clock size={13} className="shrink-0 text-emerald-600" />
                    {evento.duracaoMin} min • {NIVEIS[evento.nivel] || evento.nivel} • {GENEROS[evento.genero] || evento.genero} • {formatarDinheiro(evento.preco)}
                </p>

                <div className="mt-auto pt-2">
                    <div className="flex items-center justify-between text-xs mb-1">
                        <span className="flex items-center gap-1 font-medium text-slate-600">
                            <Users size={13} /> {ocupadas}/{evento.vagasTotal} vagas
                        </span>
                        <span className={`font-semibold ${pct >= 100 ? 'text-amber-600' : 'text-emerald-700'}`}>
                            {pct >= 100 ? 'Lotado' : `${evento.vagasDisponiveis} livres`}
                        </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                            className={`h-full rounded-full ${pct >= 100 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                            style={{ width: `${Math.min(pct, 100)}%` }}
                        />
                    </div>
                </div>
            </div>

            <div className="px-4 pb-4 flex flex-wrap gap-2">
                {evento.status === 'ATIVO' && (
                    <>
                        <Botao variante="secundario" className="flex-1" onClick={() => onEditar(evento)}>
                            <Pencil size={14} /> Editar
                        </Botao>
                        <Botao variante="secundario" className="flex-1" onClick={() => onCancelar(evento)}>
                            <Ban size={14} /> Cancelar
                        </Botao>
                    </>
                )}
                <Botao variante="perigo" className="flex-1" onClick={() => onExcluir(evento)}>
                    <Trash2 size={14} /> Excluir
                </Botao>
            </div>
        </article>
    );
}

export default function EventosOrganizador() {
    const [eventos, setEventos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [locais, setLocais] = useState([]);
    const [form, setForm] = useState(null);
    const [editandoId, setEditandoId] = useState(null);
    const [arquivo, setArquivo] = useState(null);
    const [preview, setPreview] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState('');
    const [erroForm, setErroForm] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [versao, setVersao] = useState(0);
    const [busca, setBusca] = useState('');
    const [filtroStatus, setFiltroStatus] = useState('ATIVO');

    useEffect(() => {
        async function carregar() {
            try {
                const [lista, cats, locs] = await Promise.all([meusEventos(), listarCategorias(), listarLocais({ limit: 100 })]);
                setEventos(lista.data);
                setCategorias(cats.data);
                setLocais(locs.data);
            } catch (err) {
                setErro(err.message);
            } finally {
                setCarregando(false);
            }
        }
        carregar();
    }, [versao]);

    const mudar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    function escolherImagem(e) {
        const arq = e.target.files[0];
        if (arq && arq.size > 5 * 1024 * 1024) {
            setErroForm('A imagem deve ter no máximo 5 MB.');
            e.target.value = '';
            return;
        }
        setErroForm('');
        setArquivo(arq || null);
        setPreview(arq ? URL.createObjectURL(arq) : '');
    }

    function fecharForm() {
        if (preview) URL.revokeObjectURL(preview);
        setForm(null);
        setArquivo(null);
        setPreview('');
        setErroForm('');
    }

    function novo() {
        setEditandoId(null);
        setForm(VAZIO);
        setArquivo(null);
        setPreview('');
        setErroForm('');
    }

    function editar(e) {
        setEditandoId(e.id);
        setArquivo(null);
        setPreview('');
        setForm({
            titulo: e.titulo, descricao: e.descricao, regras: e.regras || '',
            dataHora: paraInput(e.dataHora), duracaoMin: String(e.duracaoMin),
            vagasTotal: String(e.vagasTotal), preco: String(e.preco),
            categoriaId: String(e.categoriaId), localId: String(e.localId),
            nivel: e.nivel, genero: e.genero, imagemUrl: e.imagemUrl || '',
        });
        setErroForm('');
    }

    async function salvar(ev) {
        ev.preventDefault();
        setErroForm('');
        setMensagem('');
        const teste = esquema.safeParse(form);
        if (!teste.success) { setErroForm(teste.error.issues[0].message); return; }

        const dados = { ...teste.data, dataHora: new Date(form.dataHora).toISOString() };
        if (form.regras?.trim()) dados.regras = form.regras.trim();
        if (form.imagemUrl) dados.imagemUrl = form.imagemUrl;

        setSalvando(true);
        try {
            const resposta = editandoId ? await editarEvento(editandoId, dados) : await criarEvento(dados);
            if (arquivo) await enviarImagem(`/uploads/eventos/${resposta.data.id}`, arquivo);
            setMensagem(editandoId ? 'Evento atualizado!' : 'Evento criado!');
            fecharForm();
            setVersao((v) => v + 1);
        } catch (err) {
            setErroForm(err.message);
        } finally {
            setSalvando(false);
        }
    }

    // Cancelar: as inscrições são canceladas e os atletas recebem notificação
    async function cancelar(e) {
        const motivo = window.prompt(`Cancelar o evento "${e.titulo}"? Os inscritos serão avisados.
Motivo (opcional):`);
        if (motivo === null) return;
        setMensagem('');
        setErro('');
        try {
            const resposta = await cancelarEvento(e.id, motivo.trim());
            setMensagem(`Evento cancelado. ${resposta.data.inscricoesCanceladas} inscrito(s) e ${resposta.data.removidosDaFila} da fila foram avisados.`);
            setVersao((v) => v + 1);
        } catch (err) {
            setErro(err.message);
        }
    }

    async function excluir(e) {
        if (!window.confirm(`Excluir o evento "${e.titulo}"?`)) return;
        setMensagem('');
        try {
            await excluirEvento(e.id);
            setMensagem('Evento excluído.');
            setVersao((v) => v + 1);
        } catch (err) {
            setErro(err.message);
        }
    }

    const texto = busca.toLowerCase();
    const visiveis = eventos.filter((e) =>
        (!filtroStatus || e.status === filtroStatus) &&
        (!texto || `${e.titulo} ${e.local?.nome} ${e.categoria?.nome}`.toLowerCase().includes(texto)))
        .sort((a, b) => new Date(a.dataHora) - new Date(b.dataHora));

    const ativos = eventos.filter((e) => e.status === 'ATIVO').length;
    const localEscolhido = locais.find((l) => String(l.id) === String(form?.localId));

    if (carregando) return <Carregando />;

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Meus Eventos</h1>
                    <p className="text-sm text-slate-500">Crie, edite e acompanhe as partidas que você organiza.</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">{ativos} ativos</span>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">{eventos.length} no total</span>
                    </div>
                </div>
                <Botao onClick={novo}><Plus size={16} /> Novo evento</Botao>
            </div>

            {erro && <MensagemErro mensagem={erro} />}
            {mensagem && <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl p-4">{mensagem}</p>}

            <div className="flex flex-col sm:flex-row gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                        type="text"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        placeholder="Buscar por título, local ou esporte..."
                        className="w-full pl-9 pr-3 py-2 bg-transparent text-sm focus:outline-none text-slate-700"
                    />
                </div>
                <div className="flex gap-1 overflow-x-auto px-1">
                    {[
                        { id: '', texto: 'Todos' },
                        { id: 'ATIVO', texto: 'Ativos' },
                        { id: 'FINALIZADO', texto: 'Finalizados' },
                        { id: 'CANCELADO', texto: 'Cancelados' },
                    ].map((opcao) => (
                        <button
                            key={opcao.id || 'todos'}
                            type="button"
                            onClick={() => setFiltroStatus(opcao.id)}
                            className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${filtroStatus === opcao.id ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
                        >
                            {opcao.texto}
                        </button>
                    ))}
                </div>
            </div>

            {visiveis.length === 0 ? (
                <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-10 text-center">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                        <Calendar size={28} />
                    </div>
                    <p className="text-sm text-slate-500">
                        {eventos.length === 0 ? 'Você ainda não criou nenhum evento.' : 'Nenhum evento encontrado com esses filtros.'}
                    </p>
                    {eventos.length === 0 && (
                        <div className="mt-4">
                            <Botao onClick={novo}><Plus size={16} /> Criar primeiro evento</Botao>
                        </div>
                    )}
                </div>
            ) : (
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
                    {visiveis.map((e) => (
                        <CardEvento key={e.id} evento={e} onEditar={editar} onCancelar={cancelar} onExcluir={excluir} />
                    ))}
                </div>
            )}

            {form && (
                <div className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center p-0 sm:p-4">
                    <button type="button" className="absolute inset-0 bg-slate-900/40" aria-label="Fechar" onClick={fecharForm} />
                    <form
                        onSubmit={salvar}
                        className="relative w-full sm:max-w-2xl h-[100dvh] sm:h-auto sm:max-h-[92vh] bg-white sm:rounded-2xl shadow-xl p-5 sm:p-6 flex flex-col gap-4"
                    >
                        <div className="flex items-start justify-between gap-3 shrink-0">
                            <h2 className="text-lg font-bold text-slate-900">{editandoId ? 'Editar evento' : 'Novo evento'}</h2>
                            <button type="button" onClick={fecharForm} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer" aria-label="Fechar">
                                <X size={18} />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-4 pr-0.5">

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Rotulo texto="Título"><input name="titulo" value={form.titulo} onChange={mudar} className={campo} /></Rotulo>
                            <Rotulo texto="Data e hora"><input type="datetime-local" name="dataHora" value={form.dataHora} onChange={mudar} className={campo} /></Rotulo>
                            <Rotulo texto="Esporte">
                                <select name="categoriaId" value={form.categoriaId} onChange={mudar} className={campo}>
                                    <option value="">Selecione</option>
                                    {categorias.filter((c) => !String(c.nome).startsWith('TESTE')).map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
                                </select>
                            </Rotulo>
                            <Rotulo texto="Local">
                                <select name="localId" value={form.localId} onChange={mudar} className={campo}>
                                    <option value="">Selecione</option>
                                    {locais.filter((l) => !String(l.nome).startsWith('TESTE')).map((l) => (
                                        <option key={l.id} value={l.id}>{l.nome} — {l.cidade} (até {l.capacidade})</option>
                                    ))}
                                </select>
                                {localEscolhido && <p className="text-[11px] text-slate-500 mt-1">Capacidade do local: {localEscolhido.capacidade} vagas</p>}
                            </Rotulo>
                            <Rotulo texto="Vagas"><input type="number" name="vagasTotal" value={form.vagasTotal} onChange={mudar} className={campo} /></Rotulo>
                            <Rotulo texto="Duração (minutos)"><input type="number" name="duracaoMin" value={form.duracaoMin} onChange={mudar} className={campo} /></Rotulo>
                            <Rotulo texto="Preço (R$)"><input type="number" step="0.01" name="preco" value={form.preco} onChange={mudar} className={campo} /></Rotulo>
                            <div className="grid grid-cols-2 gap-3">
                                <Rotulo texto="Nível">
                                    <select name="nivel" value={form.nivel} onChange={mudar} className={campo}>
                                        {Object.entries(NIVEIS).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
                                    </select>
                                </Rotulo>
                                <Rotulo texto="Gênero">
                                    <select name="genero" value={form.genero} onChange={mudar} className={campo}>
                                        {Object.entries(GENEROS).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
                                    </select>
                                </Rotulo>
                            </div>
                        </div>

                        <Rotulo texto="Descrição"><textarea name="descricao" rows={3} value={form.descricao} onChange={mudar} className={campo} /></Rotulo>
                        <Rotulo texto="Regras (opcional)"><textarea name="regras" rows={2} value={form.regras} onChange={mudar} className={campo} /></Rotulo>

                        <div className="flex flex-wrap items-center gap-4">
                            {(preview || form.imagemUrl) && (
                                <img src={preview || form.imagemUrl} alt="Imagem do evento" className="w-28 h-20 rounded-xl object-cover border border-slate-200" />
                            )}
                            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
                                <ImagePlus size={16} />
                                Imagem do evento (até 5 MB)
                                <input type="file" name="imagem" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={escolherImagem} />
                            </label>
                        </div>

                        {erroForm && <MensagemErro mensagem={erroForm} />}
                        </div>
                        <div className="shrink-0 flex flex-wrap gap-2 pt-1">
                            <Botao type="submit" carregando={salvando}>{editandoId ? 'Salvar alterações' : 'Criar evento'}</Botao>
                            <Botao variante="secundario" onClick={fecharForm}>Cancelar</Botao>
                        </div>
                    </form>
                </div>
            )}

            <MinhasReservas />
        </div>
    );
}
