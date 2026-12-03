import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import Botao from './ui/Botao';
import Badge from './ui/Badge';
import Modal from './ui/Modal';
import { Carregando, MensagemErro } from './ui/Estados';
import { criarCategoria, editarCategoria, excluirCategoria, listarCategorias } from '../services/esporteService';

const VAZIO = { nome: '', descricao: '', cor: '#3B82F6', icone: 'sport', ativo: true };
const campo = 'mt-1 w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-normal focus:outline-none focus:ring-2 focus:ring-emerald-500';

// Cadastro de modalidades (categorias): listar, criar, editar e excluir
export default function GerenciarModalidades() {
    const [modalidades, setModalidades] = useState([]);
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
                const resposta = await listarCategorias();
                setModalidades(resposta.data);
            } catch (err) {
                setErro(err.message);
            } finally {
                setCarregando(false);
            }
        }
        carregar();
    }, [versao]);

    function abrir(modalidade) {
        setEditandoId(modalidade?.id || null);
        setForm(modalidade
            ? { nome: modalidade.nome, descricao: modalidade.descricao || '', cor: modalidade.cor, icone: modalidade.icone, ativo: modalidade.ativo }
            : VAZIO);
        setErroForm('');
    }

    const mudar = (e) => setForm({ ...form, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

    async function salvar(e) {
        e.preventDefault();
        if (form.nome.trim().length < 3) { setErroForm('O nome precisa ter pelo menos 3 letras.'); return; }
        const dados = { ...form, nome: form.nome.trim(), descricao: form.descricao.trim() || undefined };
        setSalvando(true);
        try {
            if (editandoId) await editarCategoria(editandoId, dados);
            else await criarCategoria(dados);
            setMensagem(editandoId ? 'Modalidade atualizada!' : 'Modalidade criada!');
            setForm(null);
            setVersao((v) => v + 1);
        } catch (err) {
            setErroForm(err.message);
        } finally {
            setSalvando(false);
        }
    }

    async function excluir(modalidade) {
        if (!window.confirm(`Excluir a modalidade "${modalidade.nome}"?`)) return;
        setMensagem('');
        setErro('');
        try {
            await excluirCategoria(modalidade.id);
            setMensagem('Modalidade excluída.');
            setVersao((v) => v + 1);
        } catch (err) {
            setErro(err.message);
        }
    }

    return (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Cadastro de modalidades</h2>
                    <p className="text-xs text-slate-500">Modalidades usadas para classificar os eventos.</p>
                </div>
                <Botao onClick={() => abrir(null)}><Plus size={16} /> Nova modalidade</Botao>
            </div>

            {erro && <MensagemErro mensagem={erro} />}
            {mensagem && <p className="mb-3 text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl p-3">{mensagem}</p>}
            {carregando ? <Carregando /> : (
                <ul className="divide-y divide-slate-100">
                    {modalidades.map((m) => (
                        <li key={m.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <span className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: m.cor }} />
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-slate-800">{m.nome}</p>
                                    {m.descricao && <p className="text-xs text-slate-500 truncate">{m.descricao}</p>}
                                </div>
                                {!m.ativo && <Badge>Inativa</Badge>}
                            </div>
                            <div className="flex gap-2">
                                <Botao variante="secundario" onClick={() => abrir(m)} aria-label={`Editar ${m.nome}`}><Pencil size={14} /> Editar</Botao>
                                <Botao variante="perigo" onClick={() => excluir(m)} aria-label={`Excluir ${m.nome}`}><Trash2 size={14} /> Excluir</Botao>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            {form && (
                <Modal titulo={editandoId ? 'Editar modalidade' : 'Nova modalidade'} onFechar={() => setForm(null)}>
                    <form onSubmit={salvar} className="space-y-4">
                        <label className="block text-xs font-semibold text-slate-600">Nome
                            <input name="nome" value={form.nome} onChange={mudar} className={campo} />
                        </label>
                        <label className="block text-xs font-semibold text-slate-600">Descrição (opcional)
                            <textarea name="descricao" rows={2} value={form.descricao} onChange={mudar} className={campo} />
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            <label className="block text-xs font-semibold text-slate-600">Cor
                                <input type="color" name="cor" value={form.cor} onChange={mudar} className={`${campo} h-10 p-1`} />
                            </label>
                            <label className="block text-xs font-semibold text-slate-600">Ícone
                                <input name="icone" value={form.icone} onChange={mudar} className={campo} />
                            </label>
                        </div>
                        <label className="flex items-center gap-2 text-sm text-slate-700">
                            <input type="checkbox" name="ativo" checked={form.ativo} onChange={mudar} /> Modalidade ativa
                        </label>
                        {erroForm && <MensagemErro mensagem={erroForm} />}
                        <div className="flex gap-2">
                            <Botao type="submit" carregando={salvando}>{editandoId ? 'Salvar alterações' : 'Criar modalidade'}</Botao>
                            <Botao variante="secundario" onClick={() => setForm(null)}>Cancelar</Botao>
                        </div>
                    </form>
                </Modal>
            )}
        </section>
    );
}
