import { useEffect, useState } from 'react';
import Avatar from './ui/Avatar';
import Botao from './ui/Botao';
import UploadImagem from './ui/UploadImagem';
import { Carregando } from './ui/Estados';
import { atualizarPerfil, getUsuarioLogado, recarregarUsuario } from '../services/authService';
import { perfilPublico } from '../services/esporteService';

const campo = 'w-full bg-[#EEF2F6] text-slate-800 text-sm rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#10B981]';
const rotulo = 'block text-[11px] font-bold tracking-wider text-slate-600 uppercase mb-2';

// Perfil do usuário logado: dados, estatísticas, foto e formulário de edição
export default function FormPerfil() {
    const [usuario, setUsuario] = useState(getUsuarioLogado());
    const [estatisticas, setEstatisticas] = useState(null);
    const [form, setForm] = useState({
        nome: usuario.nome || '',
        telefone: usuario.telefone || '',
        bairro: usuario.bairro || '',
        bio: usuario.bio || '',
        posicao: usuario.posicao || '',
        vinculo: usuario.vinculo || 'AVULSO',
    });
    const [salvando, setSalvando] = useState(false);
    const [mensagem, setMensagem] = useState('');
    const atleta = usuario.papel === 'PARTICIPANTE';

    useEffect(() => {
        perfilPublico(usuario.id)
            .then((resposta) => setEstatisticas(resposta.data.estatisticas))
            .catch((err) => setMensagem(err.message));
    }, [usuario.id]);

    function alterar(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function salvar(e) {
        e.preventDefault();
        setSalvando(true);
        setMensagem('');
        // Organizador não tem posição nem vínculo
        const campos = atleta ? form : { nome: form.nome, telefone: form.telefone, bairro: form.bairro, bio: form.bio };
        // Campos vazios não são enviados (a API recusa telefone vazio)
        const dados = Object.fromEntries(Object.entries(campos).filter(([, valor]) => valor !== ''));
        try {
            await atualizarPerfil(dados);
            setUsuario(await recarregarUsuario());
            setMensagem('Perfil atualizado!');
        } catch (err) {
            setMensagem(err.message);
        } finally {
            setSalvando(false);
        }
    }

    async function fotoEnviada() {
        setUsuario(await recarregarUsuario());
        setMensagem('Foto atualizada!');
    }

    const numeros = atleta
        ? [['Partidas jogadas', estatisticas?.partidasJogadas], ['Avaliações feitas', estatisticas?.avaliacoesFeitas]]
        : [['Eventos organizados', estatisticas?.eventosOrganizados], ['Média das avaliações', estatisticas?.mediaAvaliacao], ['Avaliações recebidas', estatisticas?.totalAvaliacoes]];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Meu Perfil</h1>
                <p className="mt-2 text-sm text-slate-500">Seus dados na plataforma ArenaPulse.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                {/* Cartão com foto e números */}
                <section className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm text-center space-y-4">
                    <div className="flex justify-center">
                        <Avatar nome={usuario.nome} foto={usuario.fotoUrl} tamanho="w-24 h-24 text-3xl" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">{usuario.nome}</h2>
                        <p className="text-sm text-slate-500">{usuario.email}</p>
                        <span className="inline-block mt-2 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
                            {atleta ? 'Atleta' : 'Organizador'}
                        </span>
                    </div>
                    <div className="flex justify-center">
                        <UploadImagem caminho="/uploads/perfil" onEnviada={fotoEnviada} texto="Trocar foto" />
                    </div>
                    {estatisticas ? (
                        <div className="grid grid-cols-2 gap-3 text-left">
                            {numeros.map(([texto, valor]) => (
                                <div key={texto} className="bg-slate-50 rounded-xl p-3">
                                    <p className="text-xl font-bold text-slate-800">{valor ?? 0}</p>
                                    <p className="text-[11px] text-slate-500">{texto}</p>
                                </div>
                            ))}
                        </div>
                    ) : <Carregando texto="Carregando estatísticas..." />}
                </section>

                {/* Formulário de edição */}
                <form onSubmit={salvar} className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className={rotulo} htmlFor="nome">Nome</label>
                            <input id="nome" name="nome" required minLength={3} value={form.nome} onChange={alterar} className={campo} />
                        </div>
                        <div>
                            <label className={rotulo} htmlFor="telefone">Telefone</label>
                            <input id="telefone" name="telefone" value={form.telefone} onChange={alterar} placeholder="(19) 99999-9999" className={campo} />
                        </div>
                        <div>
                            <label className={rotulo} htmlFor="bairro">Bairro</label>
                            <input id="bairro" name="bairro" value={form.bairro} onChange={alterar} className={campo} />
                        </div>
                        {atleta && (
                            <div>
                                <label className={rotulo} htmlFor="posicao">Posição preferida</label>
                                <input id="posicao" name="posicao" value={form.posicao} onChange={alterar} placeholder="Ex.: Goleiro, Ponta" className={campo} />
                            </div>
                        )}
                        {atleta && (
                            <div>
                                <label className={rotulo} htmlFor="vinculo">Vínculo</label>
                                <select id="vinculo" name="vinculo" value={form.vinculo} onChange={alterar} className={campo}>
                                    <option value="AVULSO">Avulso</option>
                                    <option value="MENSALISTA">Mensalista</option>
                                </select>
                            </div>
                        )}
                    </div>
                    <div>
                        <label className={rotulo} htmlFor="bio">Sobre você</label>
                        <textarea id="bio" name="bio" rows={4} maxLength={500} value={form.bio} onChange={alterar} className={campo} />
                    </div>

                    {mensagem && <p className="text-sm font-medium text-emerald-800 bg-emerald-50 rounded-xl px-4 py-2">{mensagem}</p>}

                    <div className="flex justify-end">
                        <Botao type="submit" carregando={salvando}>Salvar alterações</Botao>
                    </div>
                </form>
            </div>
        </div>
    );
}
