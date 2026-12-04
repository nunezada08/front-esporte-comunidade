import { useEffect, useState } from 'react';
import { minhasReservas, cancelarReserva } from '../services/esporteService';
import { formatarData, formatarDinheiro, formatarHora } from '../utils/formatar';

const STATUS = { PENDENTE: 'Pendente', CONFIRMADA: 'Confirmada' };

// Próximas reservas de quadra do usuário, com opção de cancelar
export default function MinhasReservas() {
    const [reservas, setReservas] = useState([]);
    const [mensagem, setMensagem] = useState('');
    const [versao, setVersao] = useState(0);

    useEffect(() => {
        minhasReservas()
            .then((resposta) => setReservas(resposta.data.filter((r) => r.status !== 'CANCELADA')))
            .catch((err) => setMensagem(err.message));
    }, [versao]);

    async function cancelar(reserva) {
        if (!window.confirm(`Cancelar a reserva em "${reserva.local?.nome}"?`)) return;
        try {
            await cancelarReserva(reserva.id);
            setMensagem('Reserva cancelada.');
            setVersao((v) => v + 1);
        } catch (err) {
            setMensagem(err.message);
        }
    }

    return (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-4">Minhas reservas de quadra</h2>
            {mensagem && <p className="mb-3 text-xs font-medium text-emerald-800 bg-emerald-50 rounded-xl px-3 py-2">{mensagem}</p>}
            {reservas.length === 0 && <p className="text-xs text-slate-500">Você não tem reservas futuras.</p>}
            <ul className="space-y-3">
                {reservas.map((r) => (
                    <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50">
                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900">{r.local?.nome}</p>
                            <p className="text-xs text-slate-500">
                                {formatarData(r.dataHoraInicio, { day: '2-digit', month: 'short' })}, {formatarHora(r.dataHoraInicio)} às {formatarHora(r.dataHoraFim)}
                                {' • '}{formatarDinheiro(r.valorTotal)} • {STATUS[r.status] || r.status}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => cancelar(r)}
                            className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                            Cancelar reserva
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}
