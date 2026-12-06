import { request, montarQuery } from './api';

export const listarEventos = (filtros) => request(`/eventos${montarQuery(filtros)}`);
export const buscarEvento = (id) => request(`/eventos/${id}`);
export const resumoEventos = () => request('/eventos/resumo');
export const listarCategorias = () => request('/categorias?limit=100');

export const listarLocais = (filtros) => request(`/locais${montarQuery(filtros)}`);
export const buscarAgenda = (localId, data) => request(`/locais/${localId}/agenda?data=${data}`);
export const criarReserva = (dados) => request('/reservas', { method: 'POST', body: dados });
export const minhasReservas = () => request('/reservas/minhas?periodo=proximas');
export const cancelarReserva = (id) => request(`/reservas/${id}/cancelar`, { method: 'PATCH' });

export const minhasInscricoes = (filtros) => request(`/inscricoes/minhas${montarQuery({ limit: 100, ...filtros })}`);
export const minhasFilas = () => request('/inscricoes/minhas/espera');
// Evento lotado: a API responde 202 com a posição em data.posicao
export const inscrever = (eventoId) => request('/inscricoes', { method: 'POST', body: { eventoId } })
    .then((resposta) => ({ ...resposta, posicao: resposta?.data?.posicao }));
export const cancelarInscricao = (id) => request(`/inscricoes/${id}/cancelar`, { method: 'PATCH' });

export const inscritosDoEvento = (eventoId) => request(`/inscricoes/evento/${eventoId}?limit=100`);
export const filaDoEvento = (eventoId) => request(`/inscricoes/evento/${eventoId}/espera`);
export const fazerCheckin = (id) => request(`/inscricoes/${id}/checkin`, { method: 'PATCH' });
export const listarUsuarios = (filtros) => request(`/usuarios${montarQuery(filtros)}`);

export const perfilPublico = (id) => request(`/usuarios/${id}/perfil`);
export const avaliacoesDoEvento = (eventoId) => request(`/avaliacoes/evento/${eventoId}`);

export function enviarImagem(caminho, arquivo) {
    const form = new FormData();
    form.append('imagem', arquivo);
    return request(caminho, { method: 'POST', body: form });
}

export const meusEventos = () => request('/eventos/minhas?limit=100');
export const criarEvento = (dados) => request('/eventos', { method: 'POST', body: dados });
export const editarEvento = (id, dados) => request(`/eventos/${id}`, { method: 'PUT', body: dados });
export const excluirEvento = (id) => request(`/eventos/${id}`, { method: 'DELETE' });
export const cancelarEvento = (id, motivo) =>
    request(`/eventos/${id}/cancelar`, { method: 'PATCH', body: motivo ? { motivo } : {} });

export const sairDaFila = (eventoId) => request(`/inscricoes/espera/${eventoId}`, { method: 'DELETE' });
export const avaliarEvento = (dados) => request('/avaliacoes', { method: 'POST', body: dados });

export const listarNotificacoes = (filtros) => request(`/notificacoes${montarQuery({ limit: 10, ...filtros })}`);
export const marcarNotificacoesLidas = () => request('/notificacoes/lidas', { method: 'PATCH' });

export const criarCategoria = (dados) => request('/categorias', { method: 'POST', body: dados });
export const editarCategoria = (id, dados) => request(`/categorias/${id}`, { method: 'PUT', body: dados });
export const excluirCategoria = (id) => request(`/categorias/${id}`, { method: 'DELETE' });
export const criarLocal = (dados) => request('/locais', { method: 'POST', body: dados });
export const editarLocal = (id, dados) => request(`/locais/${id}`, { method: 'PUT', body: dados });
export const excluirLocal = (id) => request(`/locais/${id}`, { method: 'DELETE' });
