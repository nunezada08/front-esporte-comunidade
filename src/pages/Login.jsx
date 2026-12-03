import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AtSign, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';
import { login, cadastrar, rotaInicial, getUsuarioLogado } from '../services/authService';
import { getToken } from '../services/api';

export default function Login() {
    const navigate = useNavigate();

    const [abaAtiva, setAbaAtiva] = useState('entrar');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    // Quem já está logado vai direto para a sua tela inicial
    const usuarioLogado = getUsuarioLogado();
    if (getToken() && usuarioLogado) {
        return <Navigate to={rotaInicial(usuarioLogado)} replace />;
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        setErro('');
        setCarregando(true);
        try {
            // Valida no back-end (JWT) e redireciona de acordo com o tipo de usuário
            const usuario = abaAtiva === 'entrar'
                ? await login(email, senha)
                : await cadastrar({ nome, email, senha });
            navigate(rotaInicial(usuario));
        } catch (err) {
            setErro(err.message);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col justify-between bg-[#F6F9F8] text-slate-800 font-sans">
            <Header />

            {/* CONTEÚDO PRINCIPAL */}
            <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* CARD DO FORMULÁRIO (Esquerda) */}
                <div className="lg:col-span-5 bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
                        {abaAtiva === 'entrar' ? 'Bem-vindo de volta' : 'Crie sua conta'}
                    </h1>
                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                        Acesse sua conta para gerenciar quadras, organizar partidas e liderar seus
                        atletas com máxima precisão.
                    </p>

                    {/* Formulário */}
                    <form onSubmit={handleLogin} className="mt-6 space-y-5">
                        {/* Campo Nome (só no cadastro) */}
                        {abaAtiva === 'criar' && (
                            <div>
                                <label className="block text-[11px] font-bold tracking-wider text-slate-600 uppercase mb-2">
                                    Nome completo
                                </label>
                                <input
                                    type="text"
                                    required
                                    minLength={3}
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    placeholder="Seu nome"
                                    className="w-full bg-[#EEF2F6] text-slate-800 text-sm rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                                />
                            </div>
                        )}

                        {/* Campo E-mail */}
                        <div>
                            <label className="block text-[11px] font-bold tracking-wider text-slate-600 uppercase mb-2">
                                {abaAtiva === 'entrar' ? 'E-mail ou telefone' : 'E-mail corporativo ou pessoal'}
                            </label>
                            <div className="relative flex items-center">
                                <AtSign size={17} className="absolute left-3.5 text-slate-500" />
                                <input
                                    type={abaAtiva === 'entrar' ? 'text' : 'email'}
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder={abaAtiva === 'entrar' ? 'seuemail@arenapulse.com.br ou 11999990001' : 'seuemail@arenapulse.com.br'}
                                    className="w-full bg-[#EEF2F6] text-slate-800 text-sm rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                                />
                            </div>
                        </div>

                        {/* Campo Senha */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="text-[11px] font-bold tracking-wider text-slate-600 uppercase">
                                    Senha de acesso
                                </label>
                                <a
                                    href="#recuperar"
                                    className="text-xs font-semibold text-blue-600 hover:underline">
                                    Esqueceu a senha?
                                </a>
                            </div>
                            <div className="relative flex items-center">
                                <Lock size={17} className="absolute left-3.5 text-slate-500" />
                                <input
                                    type={mostrarSenha ? 'text' : 'password'}
                                    required
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-[#EEF2F6] text-slate-800 text-sm rounded-xl pl-10 pr-10 py-3 outline-none focus:ring-2 focus:ring-[#10B981] transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarSenha(!mostrarSenha)}
                                    className="absolute right-3.5 text-slate-500 hover:text-slate-700 cursor-pointer">
                                    {mostrarSenha ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>
                        </div>

                        {erro && <p className="text-sm text-red-600 bg-red-50 rounded-xl px-3 py-2">{erro}</p>}

                        {/* Botão Submit */}
                        <button
                            type="submit"
                            disabled={carregando}
                            className="w-full bg-[#056839] hover:bg-[#04522d] text-white font-semibold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer mt-2">
                            <span>{carregando ? 'Aguarde...' : abaAtiva === 'entrar' ? 'Entrar na plataforma' : 'Criar conta'}</span>
                            <ArrowRight size={17} />
                        </button>
                    </form>

                    {/* Rodapé do Card */}
                    <p className="text-xs text-slate-500 mt-6">
                        Ainda não tem conta no ArenaPulse?{' '}
                        <button
                            type="button"
                            onClick={() => setAbaAtiva(abaAtiva === 'entrar' ? 'criar' : 'entrar')}
                            className="text-[#056839] font-semibold hover:underline cursor-pointer">
                            {abaAtiva === 'entrar' ? 'Cadastre-se' : 'Fazer login'}
                        </button>
                    </p>
                </div>

                {/* BANNER / IMAGEM DA DIREITA */}
                <div className="lg:col-span-7 relative h-[540px] rounded-3xl overflow-hidden bg-[#1E2D3D] shadow-md hidden lg:block">
                    <img
                        src="https://images.unsplash.com/photo-1518605368461-1ee7e33f28e7?q=80&w=1200&auto=format&fit=crop"
                        alt="Partida noturna na arena"
                        className="w-full h-full object-cover opacity-25 mix-blend-luminosity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#162231]/90 via-[#1E2D3D]/60 to-transparent" />
                </div>
            </main>

            <Footer />
        </div>
    );
}
