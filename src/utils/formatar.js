export const formatarData = (iso, opcoes = { weekday: 'long', day: '2-digit', month: 'long' }) =>
    iso ? new Date(iso).toLocaleDateString('pt-BR', opcoes) : '—';

export const formatarHora = (iso) =>
    iso ? new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '—';

export const formatarDinheiro = (valor) => {
    const numero = Number(valor || 0);
    return numero === 0 ? 'Gratuito' : numero.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

export const iniciais = (nome = '') =>
    nome.split(' ').filter(Boolean).slice(0, 2).map((parte) => parte[0]).join('').toUpperCase();

export const NIVEIS = { LIVRE: 'Livre', INICIANTE: 'Iniciante', INTERMEDIARIO: 'Intermediário', AVANCADO: 'Avançado' };
export const GENEROS = { MISTO: 'Misto', FEMININO: 'Feminino', MASCULINO: 'Masculino' };
