import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AtSign, Lock, Eye, EyeOff, User, Phone, ArrowLeft, LogOut } from 'lucide-react';
import { FaTableTennisPaddleBall } from 'react-icons/fa6';
import { z } from 'zod';

import VideoFundo from '../components/VideoFundo';
import BotaoTema from '../components/BotaoTema';
import { login, cadastrar, rotaInicial, getUsuarioLogado, sair } from '../services/authService';
import { getToken } from '../services/api';

// Mesmas regras do back-end (registerSchema), para avisar antes de enviar
const esquemaCadastro = z.object({
    nome: z.string().trim().min(3, 'O nome precisa ter pelo menos 3 letras'),
    email: z.string().trim().email('Informe um e-mail válido'),
    telefone: z.string().trim().refine((valor) => valor === '' || /^[\d\s()+-]{8,20}$/.test(valor), 'Telefone inválido: use DDD + número'),
    senha: z.string()
        .min(8, 'A senha deve ter pelo menos 8 caracteres')
        .regex(/[A-Za-z]/, 'A senha deve ter pelo menos uma letra')
        .regex(/\d/, 'A senha deve ter pelo menos um número'),
});

const classeCampo = 'w-full bg-white text-slate-900 text-sm rounded-xl pl-10 pr-4 py-3 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-400 transition-all';
const classeRotulo = 'block text-sm font-medium text-white/85 mb-1.5';

export default function Login() {
    const navigate = useNavigate();
    const [parametros] = useSearchParams();

    const [abaAtiva, setAbaAtiva] = useState(parametros.get('modo') === 'criar' ? 'criar' : 'entrar');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    // Quem já está logado vê um aviso com atalho para o painel ou para trocar de conta
    // (antes a página mandava direto para o painel e parecia que o botão Entrar não funcionava)
    const [sessao, setSessao] = useState(() => (getToken() ? getUsuarioLogado() : null));

    function trocarDeConta() {
        sair();
        setSessao(null);
        setAbaAtiva('entrar');
    }

    const criando = abaAtiva === 'criar';

    function trocarAba(aba) {
        setAbaAtiva(aba);
        setErro('');
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        setErro('');

        let dadosCadastro = null;
        if (criando) {
            const teste = esquemaCadastro.safeParse({ nome, email, telefone, senha });
            if (!teste.success) { setErro(teste.error.issues[0].message); return; }
            dadosCadastro = { nome: teste.data.nome, email: teste.data.email, senha: teste.data.senha };
            if (teste.data.telefone) dadosCadastro.telefone = teste.data.telefone;
        }

        setCarregando(true);
        try {
            // Valida no back-end (JWT) e redireciona de acordo com o tipo de usuário
            const usuario = criando ? await cadastrar(dadosCadastro) : await login(email, senha);
            navigate(rotaInicial(usuario));
        } catch (err) {
            setErro(err.message);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="relative min-h-[100svh] flex flex-col text-white overflow-hidden font-sans">
            <VideoFundo />
            <div className="absolute inset-0 bg-[#081A33]/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#081A33]/85 via-[#081A33]/40 to-transparent" />

            <header className="relative z-10 max-w-6xl w-full mx-auto px-6 py-5 flex items-center justify-between gap-4">
                <Link to="/" className="flex items-center gap-2.5 min-h-11">
                    <span className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-slate-900">
                        <FaTableTennisPaddleBall className="w-5 h-5" />
                    </span>
                    <span className="font-display text-2xl font-bold tracking-wide">ArenaPulse</span>
                </Link>
                <div className="flex items-center gap-2">
                    <BotaoTema className="text-white hover:bg-white/10" />
                    <Link to="/" className="flex items-center gap-1.5 min-h-11 text-sm font-medium text-white/75 hover:text-white">
                        <ArrowLeft size={16} />
                        Página inicial
                    </Link>
                </div>
            </header>

            <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 pt-4 pb-24 grid lg:grid-cols-2 gap-10 items-center">
                {/* Frase da esquerda (só em telas grandes) */}
                <div className="hidden lg:block">
                    <p className="font-display font-extrabold uppercase leading-[0.9] tracking-tight text-7xl max-w-[10ch]">
                        {criando ? 'Seu time te espera' : 'De volta para a quadra'}
                    </p>
                    <p className="mt-5 max-w-md text-lg text-white/75 leading-relaxed">
                        {criando
                            ? 'Crie sua conta de atleta e entre nas partidas da sua cidade, com vaga garantida ou fila de espera.'
                            : 'Suas inscrições, a fila de espera e as reservas de quadra estão te esperando.'}
                    </p>
                </div>

                {/* CARD DE VIDRO */}
                <div className="w-full max-w-md justify-self-center lg:justify-self-end rounded-3xl border border-white/15 bg-[#081A33]/60 backdrop-blur-xl p-6 sm:p-9 shadow-2xl shadow-black/30">
                    {sessao ? (
                        <JaConectado usuario={sessao} onTrocar={trocarDeConta} />
                    ) : (
                        <>
                            {/* Entrar / Criar conta */}
                            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/10 text-sm font-semibold">
                                {[['entrar', 'Entrar'], ['criar', 'Criar conta']].map(([aba, texto]) => (
                                    <button
                                        key={aba}
                                        type="button"
                                        onClick={() => trocarAba(aba)}
                                        aria-pressed={abaAtiva === aba}
                                        className={`py-2 rounded-lg cursor-pointer transition-colors ${abaAtiva === aba ? 'bg-white text-slate-900' : 'text-white/75 hover:text-white'}`}>
                                        {texto}
                                    </button>
                                ))}
                            </div>
        
                            <h1 className="mt-7 text-2xl sm:text-3xl font-bold tracking-tight">
                                {criando ? 'Crie sua conta' : 'Bem-vindo de volta'}
                            </h1>
                            <p className="text-sm text-white/70 mt-1.5 leading-relaxed">
                                {criando ? 'Leva menos de um minuto. A conta criada aqui é de atleta.' : 'Entre com seu e-mail ou telefone.'}
                            </p>
        
                            <form onSubmit={handleLogin} className="mt-6 space-y-4" noValidate={criando}>
                                {/* Nome (só no cadastro) */}
                                {criando && (
                                    <div>
                                        <label htmlFor="nome" className={classeRotulo}>Nome completo</label>
                                        <div className="relative flex items-center">
                                            <User size={17} className="absolute left-3.5 text-slate-500" />
                                            <input id="nome" type="text" autoComplete="name" required value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" className={classeCampo} />
                                        </div>
                                    </div>
                                )}
        
                                {/* E-mail (ou telefone, no login) */}
                                <div>
                                    <label htmlFor="email" className={classeRotulo}>{criando ? 'E-mail' : 'E-mail ou telefone'}</label>
                                    <div className="relative flex items-center">
                                        <AtSign size={17} className="absolute left-3.5 text-slate-500" />
                                        <input
                                            id="email"
                                            type={criando ? 'email' : 'text'}
                                            autoComplete={criando ? 'email' : 'username'}
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder={criando ? 'voce@email.com' : 'voce@email.com ou telefone'}
                                            className={classeCampo}
                                        />
                                    </div>
                                </div>
        
                                {/* Telefone (opcional, só no cadastro: permite entrar pelo telefone depois) */}
                                {criando && (
                                    <div>
                                        <label htmlFor="telefone" className={classeRotulo}>Telefone <span className="text-white/50 font-normal">(opcional)</span></label>
                                        <div className="relative flex items-center">
                                            <Phone size={17} className="absolute left-3.5 text-slate-500" />
                                            <input id="telefone" type="tel" autoComplete="tel" value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(11) 99999-0001" className={classeCampo} />
                                        </div>
                                    </div>
                                )}
        
                                {/* Senha */}
                                <div>
                                    <label htmlFor="senha" className={classeRotulo}>Senha</label>
                                    <div className="relative flex items-center">
                                        <Lock size={17} className="absolute left-3.5 text-slate-500" />
                                        <input
                                            id="senha"
                                            type={mostrarSenha ? 'text' : 'password'}
                                            autoComplete={criando ? 'new-password' : 'current-password'}
                                            required
                                            value={senha}
                                            onChange={(e) => setSenha(e.target.value)}
                                            placeholder="••••••••"
                                            aria-describedby={criando ? 'dica-senha' : undefined}
                                            className={`${classeCampo} pr-11`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setMostrarSenha(!mostrarSenha)}
                                            aria-label={mostrarSenha ? 'Esconder senha' : 'Mostrar senha'}
                                            className="absolute right-0 w-11 h-11 flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer">
                                            {mostrarSenha ? <EyeOff size={17} /> : <Eye size={17} />}
                                        </button>
                                    </div>
                                    {criando && <p id="dica-senha" className="text-xs text-white/60 mt-1.5">Mínimo de 8 caracteres, com letra e número.</p>}
                                </div>
        
                                {erro && <p role="alert" className="text-sm text-red-100 bg-red-500/20 border border-red-400/30 rounded-xl px-3 py-2">{erro}</p>}
        
                                <button
                                    type="submit"
                                    disabled={carregando}
                                    className="w-full bg-[#056839] hover:bg-[#04522d] disabled:opacity-60 disabled:cursor-wait text-white font-semibold text-sm py-3.5 rounded-xl transition-colors cursor-pointer mt-2">
                                    {carregando ? 'Aguarde...' : criando ? 'Criar conta' : 'Entrar na plataforma'}
                                </button>
                            </form>
        
                            <p className="text-sm text-white/70 mt-6">
                                {criando ? 'Já tem conta?' : 'Ainda não tem conta no ArenaPulse?'}{' '}
                                <button type="button" onClick={() => trocarAba(criando ? 'entrar' : 'criar')} className="text-emerald-300 font-semibold hover:underline cursor-pointer">
                                    {criando ? 'Entrar' : 'Cadastre-se'}
                                </button>
                            </p>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

// Aviso para quem abre /entrar já logado: seguir para o painel ou sair e entrar com outra conta
function JaConectado({ usuario, onTrocar }) {
    const tipoDeConta = usuario.papel === 'ORGANIZADOR' ? 'organizador' : 'atleta';

    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Você já está conectado</h1>
            <p className="text-sm text-white/70 mt-1.5 leading-relaxed">
                Conta de {tipoDeConta}: <span className="font-semibold text-white">{usuario.nome}</span>
            </p>

            <Link
                to={rotaInicial(usuario)}
                className="mt-7 block w-full text-center bg-[#056839] hover:bg-[#04522d] text-white font-semibold text-sm py-3.5 rounded-xl transition-colors">
                Ir para o meu painel
            </Link>
            <button
                type="button"
                onClick={onTrocar}
                className="mt-3 w-full flex items-center justify-center gap-2 border border-white/20 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm py-3.5 rounded-xl transition-colors cursor-pointer">
                <LogOut size={16} />
                Sair e entrar com outra conta
            </button>
        </div>
    );
}
