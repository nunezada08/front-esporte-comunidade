import { request } from './api';

export function getUsuarioLogado() {
    const salvo = localStorage.getItem('usuario');
    return salvo ? JSON.parse(salvo) : null;
}

function salvarUsuario(usuario) {
    localStorage.setItem('usuario', JSON.stringify(usuario));
}

// Login com e-mail ou telefone: guarda o token JWT e os dados completos do usuário
export async function login(emailOuTelefone, senha) {
    const valor = emailOuTelefone.trim();
    const credencial = valor.includes('@') ? { email: valor } : { telefone: valor };
    const resposta = await request('/auth/login', { method: 'POST', body: { ...credencial, senha } });
    localStorage.setItem('token', resposta.token);
    const completo = await request(`/usuarios/${resposta.usuario.id}`);
    salvarUsuario(completo.data);
    return completo.data;
}

// Cadastro público (sempre cria atleta) e já entra na conta
export async function cadastrar(dados) {
    await request('/auth/register', { method: 'POST', body: dados });
    return login(dados.email, dados.senha);
}

export function sair() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
}

// Busca de novo os dados do usuário logado (ex.: depois de editar o perfil)
export async function recarregarUsuario() {
    const atual = getUsuarioLogado();
    const completo = await request(`/usuarios/${atual.id}`);
    salvarUsuario(completo.data);
    return completo.data;
}

export async function atualizarPerfil(dados) {
    const resposta = await request('/auth/me', { method: 'PUT', body: dados });
    return resposta.data;
}

export function rotaInicial(usuario) {
    return usuario?.papel === 'ORGANIZADOR' ? '/organizador/esportes' : '/atleta/atividades';
}
