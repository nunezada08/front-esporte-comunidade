import { iniciais } from '../../utils/formatar';

export default function Avatar({ nome = '', foto, tamanho = 'w-10 h-10 text-sm' }) {
    if (foto) return <img src={foto} alt={nome} className={`${tamanho} rounded-full object-cover`} />;
    return (
        <div className={`${tamanho} rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold shrink-0`}>
            {iniciais(nome) || '?'}
        </div>
    );
}
