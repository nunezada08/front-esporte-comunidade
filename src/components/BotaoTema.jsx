import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { alternarTema, ouvirTema, temaAtual } from '../services/tema';

// Botão sol / lua que troca entre o modo claro e o escuro.
// sobreVideo: versão clara, para ficar em cima do vídeo da página inicial.
export default function BotaoTema({ sobreVideo = false }) {
    const tema = useSyncExternalStore(ouvirTema, temaAtual);
    const escuro = tema === 'escuro';
    const cores = sobreVideo
        ? 'text-white/80 hover:text-white hover:bg-white/10'
        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100';

    return (
        <button
            type="button"
            onClick={alternarTema}
            aria-label={escuro ? 'Ativar modo claro' : 'Ativar modo escuro'}
            aria-pressed={escuro}
            title={escuro ? 'Modo claro' : 'Modo escuro'}
            className={`w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-xl transition-colors cursor-pointer ${cores}`}>
            {escuro ? <Sun size={19} /> : <Moon size={19} />}
        </button>
    );
}
