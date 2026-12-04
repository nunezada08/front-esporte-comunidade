import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

// Alterna entre modo claro e escuro. A escolha fica salva no navegador;
// sem escolha salva, o index.html segue o tema do sistema
export default function BotaoTema({ className = '' }) {
    const [escuro, setEscuro] = useState(() => document.documentElement.classList.contains('dark'));

    function alternar() {
        const novo = !escuro;
        document.documentElement.classList.toggle('dark', novo);
        localStorage.setItem('tema', novo ? 'escuro' : 'claro');
        setEscuro(novo);
    }

    return (
        <button
            type="button"
            onClick={alternar}
            aria-label={escuro ? 'Ativar modo claro' : 'Ativar modo escuro'}
            aria-pressed={escuro}
            title={escuro ? 'Modo claro' : 'Modo escuro'}
            className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${className}`}>
            {escuro ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
    );
}
