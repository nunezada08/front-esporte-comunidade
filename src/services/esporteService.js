import { request, montarQuery } from './api';

// Eventos (partidas)
export const listarEventos = (filtros) => request(`/eventos${montarQuery(filtros)}`);
export const buscarEvento = (id) => request(`/eventos/${id}`);
export const resumoEventos = () => request('/eventos/resumo');
export const listarCategorias = () => request('/categorias?limit=100');

// Locais (quadras)
export const listarLocais = (filtros) => request(`/locais${montarQuery(filtros)}`);
export const buscarAgenda = (localId, data) => request(`/locais/${localId}/agenda?data=${data}`);
export const criarReserva = (dados) => request('/reservas', { method: 'POST', body: dados });
export const minhasReservas = () => request('/reservas/minhas?periodo=proximas');
export const cancelarReserva = (id) => request(`/reservas/${id}/cancelar`, { method: 'PATCH' });

// Inscrições do atleta
export const minhasInscricoes = (filtros) => request(`/inscricoes/minhas${montarQuery({ limit: 100, ...filtros })}`);
export const minhasFilas = () => request('/inscricoes/minhas/espera');
export const inscrever = (eventoId) => request('/inscricoes', { method: 'POST', body: { eventoId } });
export const cancelarInscricao = (id) => request(`/inscricoes/${id}/cancelar`, { method: 'PATCH' });

// Organizador: participantes, fila e check-in
export const inscritosDoEvento = (eventoId) => request(`/inscricoes/evento/${eventoId}?limit=100`);
export const filaDoEvento = (eventoId) => request(`/inscricoes/evento/${eventoId}/espera`);
export const fazerCheckin = (id) => request(`/inscricoes/${id}/checkin`, { method: 'PATCH' });
export const listarUsuarios = (filtros) => request(`/usuarios${montarQuery(filtros)}`);

// Perfis e avaliações
export const perfilPublico = (id) => request(`/usuarios/${id}/perfil`);
export const avaliacoesDoEvento = (eventoId) => request(`/avaliacoes/evento/${eventoId}`);

// Upload de imagem (campo "imagem")
export function enviarImagem(caminho, arquivo) {
    const form = new FormData();
    form.append('imagem', arquivo);
    return request(caminho, { method: 'POST', body: form });
}

// Organizador: eventos criados por ele
export const meusEventos = () => request('/eventos/minhas?limit=100');
export const criarEvento = (dados) => request('/eventos', { method: 'POST', body: dados });
export const editarEvento = (id, dados) => request(`/eventos/${id}`, { method: 'PUT', body: dados });
export const excluirEvento = (id) => request(`/eventos/${id}`, { method: 'DELETE' });
export const cancelarEvento = (id, motivo) =>
    request(`/eventos/${id}/cancelar`, { method: 'PATCH', body: motivo ? { motivo } : {} });

// Atleta: sair da fila e avaliar partida em que esteve presente
export const sairDaFila = (eventoId) => request(`/inscricoes/espera/${eventoId}`, { method: 'DELETE' });
export const avaliarEvento = (dados) => request('/avaliacoes', { method: 'POST', body: dados });

// Notificações do usuário logado
export const listarNotificacoes = (filtros) => request(`/notificacoes${montarQuery({ limit: 10, ...filtros })}`);
export const marcarNotificacoesLidas = () => request('/notificacoes/lidas', { method: 'PATCH' });

// Organizador: cadastro de modalidades (categorias) e locais
export const criarCategoria = (dados) => request('/categorias', { method: 'POST', body: dados });
export const editarCategoria = (id, dados) => request(`/categorias/${id}`, { method: 'PUT', body: dados });
export const excluirCategoria = (id) => request(`/categorias/${id}`, { method: 'DELETE' });
export const criarLocal = (dados) => request('/locais', { method: 'POST', body: dados });
export const editarLocal = (id, dados) => request(`/locais/${id}`, { method: 'PUT', body: dados });
export const excluirLocal = (id) => request(`/locais/${id}`, { method: 'DELETE' });
