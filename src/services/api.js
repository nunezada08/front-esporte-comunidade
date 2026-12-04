// Endereço do back-end (Render). Pode ser trocado pela variável VITE_API_URL no arquivo .env
export const API_URL = (import.meta.env.VITE_API_URL || 'https://esporte-comunidade-api.onrender.com/api').replace(/\/+$/, '');

export function getToken() {
    return localStorage.getItem('token');
}

// Faz a requisição para a API e devolve o JSON da resposta
export async function request(caminho, opcoes = {}) {
    const headers = { ...(opcoes.headers || {}) };
    let body = opcoes.body;

    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;

    // Objetos viram JSON (FormData, usado no upload de imagem, vai direto)
    if (body && !(body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
        body = JSON.stringify(body);
    }

    let resposta;
    try {
        resposta = await fetch(`${API_URL}${caminho}`, { ...opcoes, headers, body });
    } catch {
        throw new Error('Não foi possível conectar com a API. Se o servidor estiver acordando, tente de novo em alguns segundos.');
    }

    const dados = resposta.status === 204 ? null : await resposta.json().catch(() => null);

    if (!resposta.ok) {
        // Token vencido: limpa a sessão
        // (a troca de senha também responde 401 quando a senha atual está errada: ali o token é válido)
        if (resposta.status === 401 && token && caminho !== '/auth/password') {
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            if (window.location.pathname !== '/entrar') window.location.assign('/entrar');
        }
        // Erros de validação trazem o motivo em "detalhes" (ex.: "Telefone inválido")
        const detalhe = dados?.detalhes?.[0]?.message;
        const erro = dados?.error || `Erro ${resposta.status} ao acessar ${caminho}`;
        throw new Error(detalhe ? `${erro}: ${detalhe}` : erro);
    }

    return dados;
}

// Monta "?chave=valor" ignorando filtros vazios
export function montarQuery(filtros = {}) {
    const params = new URLSearchParams();
    Object.entries(filtros).forEach(([chave, valor]) => {
        if (valor !== '' && valor !== undefined && valor !== null) params.append(chave, valor);
    });
    const texto = params.toString();
    return texto ? `?${texto}` : '';
}
