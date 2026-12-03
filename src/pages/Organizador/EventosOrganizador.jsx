import { useEffect, useState } from 'react';
import { z } from 'zod';
import { FiCalendar, FiEdit2, FiMapPin, FiPlus, FiTrash2 } from 'react-icons/fi';
import Botao from '../../components/ui/Botao';
import Badge from '../../components/ui/Badge';
import { Carregando, MensagemErro, Vazio } from '../../components/ui/Estados';
import {
    criarEvento, editarEvento, enviarImagem, excluirEvento, listarCategorias, listarLocais, meusEventos,
} from '../../services/esporteService';
import { formatarData, formatarHora, formatarDinheiro, NIVEIS, GENEROS } from '../../utils/formatar';

const VAZIO = {
    titulo: '', descricao: '', dataHora: '', duracaoMin: '60', vagasTotal: '10', preco: '0',
    categoriaId: '', localId: '', nivel: 'LIVRE', genero: 'MISTO', imagemUrl: '',
};

// Validação rápida no navegador (a API valida de novo)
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

// Valor do input datetime-local (hora local) a partir da data da API
function paraInput(iso) {
    const d = new Date(iso);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
}

const campo = 'w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500';

function Rotulo({ texto, children }) {
    return (
        <label className="block text-xs font-semibold text-slate-600">
            {texto}
            <div className="mt-1 font-normal">{children}</div>
        </label>
    );
}

export default function EventosOrganizador() {
    const [eventos, setEventos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [locais, setLocais] = useState([]);
    const [form, setForm] = useState(null); // null = formulário fechado
    const [editandoId, setEditandoId] = useState(null);
    const [arquivo, setArquivo] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState('');
    const [erroForm, setErroForm] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [versao, setVersao] = useState(0); // muda para recarregar a lista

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
        if (arq && arq.size > 5 * 1024 * 1024) { setErroForm('A imagem deve ter no máximo 5 MB.'); e.target.value = ''; return; }
        setErroForm('');
        setArquivo(arq || null);
    }

    function novo() {
        setEditandoId(null);
        setForm(VAZIO);
        setArquivo(null);
        setErroForm('');
    }

    function editar(e) {
        setEditandoId(e.id);
        setArquivo(null);
        setForm({
            titulo: e.titulo, descricao: e.descricao, dataHora: paraInput(e.dataHora), duracaoMin: String(e.duracaoMin),
            vagasTotal: String(e.vagasTotal), preco: String(e.preco), categoriaId: String(e.categoriaId), localId: String(e.localId),
            nivel: e.nivel, genero: e.genero, imagemUrl: e.imagemUrl || '', regras: e.regras || undefined,
        });
        setErroForm('');
    }

    async function salvar(ev) {
        ev.preventDefault();
        setErroForm('');
        setMensagem('');
        const teste = esquema.safeParse(form);
        if (!teste.success) { setErroForm(teste.error.issues[0].message); return; }

        const { imagemUrl, regras } = form;
        const dados = { ...teste.data, dataHora: new Date(form.dataHora).toISOString() };
        if (regras) dados.regras = regras;
        if (imagemUrl) dados.imagemUrl = imagemUrl;

        setSalvando(true);
        try {
            const resposta = editandoId ? await editarEvento(editandoId, dados) : await criarEvento(dados);
            // A API precisa do id do evento para receber a imagem
            if (arquivo) await enviarImagem(`/uploads/eventos/${resposta.data.id}`, arquivo);
            setMensagem(editandoId ? 'Evento atualizado!' : 'Evento criado!');
            setForm(null);
            setVersao((v) => v + 1);
        } catch (err) {
            setErroForm(err.message);
        } finally {
            setSalvando(false);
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

    if (carregando) return <Carregando />;

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Meus Eventos</h1>
                    <p className="text-sm text-slate-500">Crie, edite e exclua os eventos que você organiza.</p>
                </div>
                <Botao onClick={novo}><FiPlus /> Novo evento</Botao>
            </div>

            {erro && <MensagemErro mensagem={erro} />}
            {mensagem && <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl p-4">{mensagem}</p>}

            {form && (
                <form onSubmit={salvar} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                    <h2 className="text-lg font-bold text-slate-900">{editandoId ? 'Editar evento' : 'Novo evento'}</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                        <Rotulo texto="Título"><input name="titulo" value={form.titulo} onChange={mudar} className={campo} /></Rotulo>
                        <Rotulo texto="Data e hora"><input type="datetime-local" name="dataHora" value={form.dataHora} onChange={mudar} className={campo} /></Rotulo>
                        <Rotulo texto="Esporte">
                            <select name="categoriaId" value={form.categoriaId} onChange={mudar} className={campo}>
                                <option value="">Selecione</option>
                                {categorias.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
                            </select>
                        </Rotulo>
                        <Rotulo texto="Local">
                            <select name="localId" value={form.localId} onChange={mudar} className={campo}>
                                <option value="">Selecione</option>
                                {locais.map((l) => <option key={l.id} value={l.id}>{l.nome} - {l.cidade}</option>)}
                            </select>
                        </Rotulo>
                        <Rotulo texto="Vagas"><input type="number" name="vagasTotal" value={form.vagasTotal} onChange={mudar} className={campo} /></Rotulo>
                        <Rotulo texto="Duração (minutos)"><input type="number" name="duracaoMin" value={form.duracaoMin} onChange={mudar} className={campo} /></Rotulo>
                        <Rotulo texto="Preço (R$)"><input type="number" step="0.01" name="preco" value={form.preco} onChange={mudar} className={campo} /></Rotulo>
                        <div className="grid grid-cols-2 gap-4">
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

                    <div className="flex items-center gap-4">
                        {form.imagemUrl && !arquivo && <img src={form.imagemUrl} alt="Imagem do evento" className="w-24 h-16 rounded-xl object-cover" />}
                        <Rotulo texto="Imagem do evento (até 5 MB)">
                            <input type="file" name="imagem" accept="image/jpeg,image/png,image/webp,image/gif" onChange={escolherImagem} className="text-sm" />
                        </Rotulo>
                    </div>

                    {erroForm && <MensagemErro mensagem={erroForm} />}
                    <div className="flex gap-2">
                        <Botao type="submit" carregando={salvando}>{editandoId ? 'Salvar alterações' : 'Criar evento'}</Botao>
                        <Botao variante="secundario" onClick={() => setForm(null)}>Cancelar</Botao>
                    </div>
                </form>
            )}

            {eventos.length === 0 ? (
                <Vazio texto="Você ainda não criou nenhum evento." />
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {eventos.map((e) => (
                        <article key={e.id} data-testid="evento-card" className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                            {e.imagemUrl && <img src={e.imagemUrl} alt={e.titulo} className="h-36 w-full object-cover" />}
                            <div className="p-4 flex-1 space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                    <h3 className="font-bold text-slate-900">{e.titulo}</h3>
                                    <Badge cor={e.status === 'ATIVO' ? 'verde' : e.status === 'CANCELADO' ? 'vermelho' : 'cinza'}>{e.status}</Badge>
                                </div>
                                <p className="text-xs text-slate-500 flex items-center gap-1"><FiCalendar /> {formatarData(e.dataHora)} às {formatarHora(e.dataHora)}</p>
                                <p className="text-xs text-slate-500 flex items-center gap-1"><FiMapPin /> {e.local?.nome}</p>
                                <p className="text-xs text-slate-500">{e.categoria?.nome} · {e.vagasTotal - e.vagasDisponiveis}/{e.vagasTotal} vagas · {formatarDinheiro(e.preco)}</p>
                            </div>
                            <div className="p-4 pt-0 flex gap-2">
                                <Botao variante="secundario" onClick={() => editar(e)}><FiEdit2 /> Editar</Botao>
                                <Botao variante="perigo" onClick={() => excluir(e)}><FiTrash2 /> Excluir</Botao>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
