import { useState } from 'react';
import { FiUploadCloud } from 'react-icons/fi';
import { enviarImagem } from '../../services/esporteService';

// Envia uma imagem para a API (Supabase Storage) e avisa a página com a URL nova
export default function UploadImagem({ caminho, onEnviada, texto = 'Enviar foto' }) {
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState('');

    async function aoEscolher(e) {
        const arquivo = e.target.files[0];
        if (!arquivo) return;
        if (arquivo.size > 5 * 1024 * 1024) { setErro('A imagem deve ter no máximo 5 MB.'); return; }
        setEnviando(true);
        setErro('');
        try {
            const resposta = await enviarImagem(caminho, arquivo);
            onEnviada?.(resposta.data.url);
        } catch (err) {
            setErro(err.message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <div>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
                <FiUploadCloud className="w-4 h-4" />
                {enviando ? 'Enviando...' : texto}
                <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={aoEscolher} disabled={enviando} />
            </label>
            {erro && <p className="text-xs text-red-600 mt-1">{erro}</p>}
        </div>
    );
}
