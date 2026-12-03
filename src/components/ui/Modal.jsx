import { X } from 'lucide-react';

// Janela por cima da página (fecha no X ou clicando fora)
export default function Modal({ titulo, onFechar, children }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <button type="button" className="absolute inset-0 bg-slate-900/40" aria-label="Fechar" onClick={onFechar} />
            <div role="dialog" aria-label={titulo} className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-start justify-between gap-3 mb-4">
                    <h2 className="text-lg font-bold text-slate-900">{titulo}</h2>
                    <button type="button" onClick={onFechar} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer" aria-label="Fechar">
                        <X size={18} />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}
