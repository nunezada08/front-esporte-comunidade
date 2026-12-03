import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import Botao from './ui/Botao';
import Badge from './ui/Badge';
import Modal from './ui/Modal';
import { Carregando, MensagemErro } from './ui/Estados';
import { criarLocal, editarLocal, excluirLocal, listarLocais } from '../services/esporteService';
import { formatarDinheiro } from '../utils/formatar';

const VAZIO = {
    nome: '', endereco: '', bairro: '', cidade: 'Valinhos', cep: '', capacidade: '', tipo: 'Quadra',
    precoHora: '', comodidades: '', ativo: true,
};
const TIPOS = ['Quadra', 'Society', 'Areia', 'Ginásio', 'Salão', 'Campo', 'Pista'];
const campo = 'mt-1 w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-normal focus:outline-none focus:ring-2 focus:ring-emerald-500';

// Cadastro de locais (quadras): listar, criar, editar e excluir. onAlterado avisa a página para recarregar.
export default function GerenciarLocais({ onAlterado }) {
    const [locais, setLocais] = useState([]);
    const [form, setForm] = useState(null);
    const [editandoId, setEditandoId] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState('');
    const [erroForm, setErroForm] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [versao, setVersao] = useState(0);

    useEffect(() => {
        async function carregar() {
            try {
                const resposta = await listarLocais({ limit: 100 });
                setLocais(resposta.data);
            } catch (err) {
                setErro(err.message);
            } finally {
                setCarregando(false);
            }
        }
        carregar();
    }, [versao]);

    function abrir(local) {
        setEditandoId(local?.id || null);
        setForm(local ? {
            nome: local.nome, endereco: local.endereco, bairro: local.bairro || '', cidade: local.cidade, cep: local.cep,
            capacidade: local.capacidade ? String(local.capacidade) : '', tipo: local.tipo,
            precoHora: local.precoHora != null ? String(local.precoHora) : '',
            comodidades: (local.comodidades || []).join(', '), ativo: local.ativo,
        } : VAZIO);
        setErroForm('');
    }

    const mudar = (e) => setForm({ ...form, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

    async function salvar(e) {
        e.preventDefault();
        if (form.nome.trim().length < 3 || form.endereco.trim().length < 3 || form.cidade.trim().length < 3) {
            setErroForm('Preencha nome, endereço e cidade (mínimo de 3 letras cada).');
            return;
        }
        if (form.cep.trim().length < 5) { setErroForm('Informe um CEP válido.'); return; }

        const dados = {
            nome: form.nome.trim(),
            endereco: form.endereco.trim(),
            cidade: form.cidade.trim(),
            cep: form.cep.trim(),
            tipo: form.tipo.trim() || 'Quadra',
            ativo: form.ativo,
            comodidades: form.comodidades.split(',').map((c) => c.trim()).filter((c) => c.length >= 2),
        };
        if (form.bairro.trim()) dados.bairro = form.bairro.trim();
        if (form.capacidade) dados.capacidade = Number(form.capacidade);
        if (form.precoHora !== '') dados.precoHora = Number(form.precoHora);

        setSalvando(true);
        try {
            if (editandoId) await editarLocal(editandoId, dados);
            else await criarLocal(dados);
            setMensagem(editandoId ? 'Local atualizado!' : 'Local cadastrado!');
            setForm(null);
            setVersao((v) => v + 1);
            onAlterado?.();
        } catch (err) {
            setErroForm(err.message);
        } finally {
            setSalvando(false);
        }
    }

    async function excluir(local) {
        if (!window.confirm(`Excluir o local "${local.nome}"?`)) return;
        setMensagem('');
        setErro('');
        try {
            await excluirLocal(local.id);
            setMensagem('Local excluído.');
            setVersao((v) => v + 1);
            onAlterado?.();
        } catch (err) {
            setErro(err.message);
        }
    }

    return (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm mb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Cadastro de locais</h2>
                    <p className="text-xs text-slate-500">Quadras e espaços onde os eventos acontecem.</p>
                </div>
                <Botao onClick={() => abrir(null)}><Plus size={16} /> Novo local</Botao>
            </div>

            {erro && <MensagemErro mensagem={erro} />}
            {mensagem && <p className="mb-3 text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl p-3">{mensagem}</p>}
            {carregando ? <Carregando /> : (
                <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {locais.map((l) => (
                        <li key={l.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                                    {l.nome} {!l.ativo && <Badge>Inativo</Badge>}
                                </p>
                                <p className="text-xs text-slate-500">
                                    {l.tipo} • {l.bairro ? `${l.bairro}, ` : ''}{l.cidade} • {l.capacidade ? `até ${l.capacidade} pessoas` : 'capacidade livre'} • {formatarDinheiro(l.precoHora)}{Number(l.precoHora) > 0 ? '/hora' : ''}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Botao variante="secundario" onClick={() => abrir(l)} aria-label={`Editar ${l.nome}`}><Pencil size={14} /> Editar</Botao>
                                <Botao variante="perigo" onClick={() => excluir(l)} aria-label={`Excluir ${l.nome}`}><Trash2 size={14} /> Excluir</Botao>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            {form && (
                <Modal titulo={editandoId ? 'Editar local' : 'Novo local'} onFechar={() => setForm(null)}>
                    <form onSubmit={salvar} className="space-y-4">
                        <label className="block text-xs font-semibold text-slate-600">Nome
                            <input name="nome" value={form.nome} onChange={mudar} placeholder="Ex.: Arena Centro - Quadra 2" className={campo} />
                        </label>
                        <label className="block text-xs font-semibold text-slate-600">Endereço
                            <input name="endereco" value={form.endereco} onChange={mudar} className={campo} />
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            <label className="block text-xs font-semibold text-slate-600">Bairro
                                <input name="bairro" value={form.bairro} onChange={mudar} className={campo} />
                            </label>
                            <label className="block text-xs font-semibold text-slate-600">Cidade
                                <input name="cidade" value={form.cidade} onChange={mudar} className={campo} />
                            </label>
                            <label className="block text-xs font-semibold text-slate-600">CEP
                                <input name="cep" value={form.cep} onChange={mudar} className={campo} />
                            </label>
                            <label className="block text-xs font-semibold text-slate-600">Tipo
                                <select name="tipo" value={form.tipo} onChange={mudar} className={campo}>
                                    {[...new Set([...TIPOS, form.tipo])].map((t) => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </label>
                            <label className="block text-xs font-semibold text-slate-600">Capacidade (pessoas)
                                <input type="number" min="1" name="capacidade" value={form.capacidade} onChange={mudar} className={campo} />
                            </label>
                            <label className="block text-xs font-semibold text-slate-600">Preço por hora (R$)
                                <input type="number" min="0" step="0.01" name="precoHora" value={form.precoHora} onChange={mudar} className={campo} />
                            </label>
                        </div>
                        <label className="block text-xs font-semibold text-slate-600">Comodidades (separadas por vírgula)
                            <input name="comodidades" value={form.comodidades} onChange={mudar} placeholder="Vestiário, Iluminação LED, Estacionamento" className={campo} />
                        </label>
                        <label className="flex items-center gap-2 text-sm text-slate-700">
                            <input type="checkbox" name="ativo" checked={form.ativo} onChange={mudar} /> Local ativo (aparece para reservas)
                        </label>
                        {erroForm && <MensagemErro mensagem={erroForm} />}
                        <div className="flex gap-2">
                            <Botao type="submit" carregando={salvando}>{editandoId ? 'Salvar alterações' : 'Cadastrar local'}</Botao>
                            <Botao variante="secundario" onClick={() => setForm(null)}>Cancelar</Botao>
                        </div>
                    </form>
                </Modal>
            )}
        </section>
    );
}
