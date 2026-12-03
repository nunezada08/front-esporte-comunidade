import { request, montarQuery } from './api';

// Eventos (partidas)
export const listarEventos = (filtros) => request(`/eventos${montarQuery(filtros)}`);
export const buscarEvento = (id) => request(`/eventos/${id}`);
export const listarCategorias = () => request('/categorias?limit=100');

// Locais (quadras)
export const listarLocais = (filtros) => request(`/locais${montarQuery(filtros)}`);
export const buscarAgenda = (localId, data) => request(`/locais/${localId}/agenda?data=${data}`);
export const criarReserva = (dados) => request('/reservas', { method: 'POST', body: dados });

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
