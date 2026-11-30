import Header from '../../components/Header';
import Footer from '../../components/Footer';
import {
    FiCheckCircle,
    FiCalendar,
    FiMapPin,
    FiUsers,
    FiLock,
    FiInfo,
    FiShield,
} from 'react-icons/fi';
import {
    FaVolleyball,
    FaSquareParking,
    FaShower,
    FaDroplet,
    FaQrcode,
    FaPix,
    FaStar,
} from 'react-icons/fa6';

export function InformacoesQuadraAtleta() {
    const atletasConfirmados = [
        {
            id: '01',
            initials: 'RS',
            name: 'Rodrigo Silva',
            role: 'Atleta Mensalista',
            badge: 'VOCÊ',
            badgeColor: 'bg-emerald-700 text-white',
            position: 'Ponta / Lado Esquerdo',
            status: 'Vaga Confirmada',
            payment: 'Pago',
            isUser: true,
        },
        {
            id: '02',
            initials: 'LM',
            name: 'Lucas Mendes',
            role: 'Coordenador da Partida',
            badge: 'ORG',
            badgeColor: 'bg-blue-100 text-blue-700',
            position: 'Oposto / Capitão',
            status: 'Confirmado',
            payment: 'Isento',
            isUser: false,
        },
        {
            id: '03',
            initials: 'MC',
            name: 'Mariana Costa',
            position: 'Levantadora',
            status: 'Confirmado',
            payment: 'Pago',
        },
        {
            id: '04',
            initials: 'TF',
            name: 'Thiago Faria',
            position: 'Central / Meio de Rede',
            status: 'Confirmado',
            payment: 'Pago',
        },
        {
            id: '05',
            initials: 'CA',
            name: 'Camila Alencar',
            position: 'Líbero / Defesa',
            status: 'Confirmado',
            payment: 'Pago',
        },
        {
            id: '06',
            initials: 'GS',
            name: 'Gabriel Silveira',
            position: 'Ponta / Passador',
            status: 'Confirmado',
            payment: 'Pago',
        },
        {
            id: '07',
            initials: 'RM',
            name: 'Rafael Monteiro',
            position: 'Central',
            status: 'Confirmado',
            payment: 'Pago',
        },
        {
            id: '08',
            initials: 'BR',
            name: 'Bruno Rezende Jr.',
            position: 'Levantador',
            status: 'Confirmado',
            payment: 'Pago',
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
            {/* Header Importada */}
            <Header />

            {/* Área Principal */}
            <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
                {/* Breadcrumb */}
                <nav className="text-xs text-slate-400 flex items-center gap-2">
                    <span className="hover:text-slate-600 cursor-pointer">Minhas Atividades</span>
                    <span>›</span>
                    <span className="hover:text-slate-600 cursor-pointer">Vôlei de Quadra 6×6</span>
                    <span>›</span>
                    <span className="font-semibold text-slate-700">
                        Comprovante & Detalhes da Partida
                    </span>
                </nav>

                {/* Banner Verde de Confirmação */}
                <section className="rounded-2xl bg-gradient-to-r from-emerald-900 via-emerald-700 to-emerald-500 p-6 text-white shadow-sm flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0 mt-1">
                        <FiCheckCircle className="w-5 h-5 text-emerald-200" />
                    </div>

                    <div className="space-y-2.5">
                        <h2 className="text-xl font-bold leading-tight">
                            Inscrição Confirmada & Garantida!
                        </h2>

                        <div>
                            <span className="inline-block bg-white text-emerald-900 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                                VAGA ASSEGURADA #07
                            </span>
                        </div>

                        <p className="text-sm text-emerald-50 max-w-2xl leading-relaxed">
                            Olá, Rodrigo! Sua vaga para a partida de vôlei misto está validada e com
                            taxa quitada via Pix.
                        </p>

                        <div className="pt-1 space-y-1 text-xs text-emerald-100/90">
                            <div className="flex items-center gap-2">
                                <FaQrcode className="w-3.5 h-3.5" />
                                <span>Código: AP-VOL-8821-OK</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FiMapPin className="w-3.5 h-3.5" />
                                <span>Check-in Digital Liberado</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Card Principal de Resumo da Partida */}
                <section className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-6">
                    {/* Cabeçalho do Card */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                                <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-600">
                                    Vôlei Indoor
                                </span>
                                <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-600">
                                    Nível Intermediário
                                </span>
                                <span className="text-slate-400">
                                    Partida Esportiva Oficial • Piso Flutuante Amortecido
                                </span>
                            </div>

                            <h1 className="text-2xl font-bold text-slate-900">
                                Vôlei de Quadra 6×6 – Misto Intermediário
                            </h1>
                        </div>

                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-600 self-start">
                            <FiLock className="w-3.5 h-3.5 text-slate-400" />
                            <span>Inscrição Privativa & Confirmada</span>
                        </div>
                    </div>

                    {/* Grid de 4 Informações Rápidas */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Data & Horário */}
                        <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-600 uppercase">
                                <FiCalendar className="w-3.5 h-3.5" />
                                <span>DATA & HORÁRIO</span>
                            </div>
                            <p className="text-sm font-bold text-slate-900">Terça, 22 de Outubro</p>
                            <p className="text-xs text-slate-500">19:00 às 21:00 • 2h min</p>
                        </div>

                        {/* Local & Quadra */}
                        <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-600 uppercase">
                                <FiMapPin className="w-3.5 h-3.5" />
                                <span>LOCAL & QUADRA</span>
                            </div>
                            <p className="text-sm font-bold text-slate-900">
                                Ginásio Clube Pinheiros
                            </p>
                            <p className="text-xs font-medium text-emerald-600">
                                Quadra Poliesportiva Coberta 2
                            </p>
                            <p className="text-[11px] text-slate-400 leading-snug">
                                Rua Tucumã, 142 - Jardim Europa
                            </p>
                        </div>

                        {/* Taxa de Rateio */}
                        <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase">
                                <FaPix className="w-3.5 h-3.5 text-emerald-600" />
                                <span>TAXA DE RATEIO</span>
                            </div>
                            <div className="flex items-baseline gap-1.5">
                                <p className="text-sm font-bold text-slate-900">R$ 28,00</p>
                                <span className="text-[11px] text-slate-400">/ atleta</span>
                            </div>
                            <p className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                                <FiCheckCircle className="w-3 h-3" /> Pago via Pix
                            </p>
                            <p className="text-[11px] text-slate-400">Comprovante verificado</p>
                        </div>

                        {/* Quadro de Vagas */}
                        <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-100 space-y-1.5">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase">
                                <FiUsers className="w-3.5 h-3.5" />
                                <span>QUADRO DE VAGAS</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-bold text-slate-900">12 / 12 Vagas</p>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-rose-100 text-rose-700">
                                    Lotada
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Seção Intermediária: Quadra & Instalações (Esq) + Localização GPS (Dir) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    {/* Coluna Esquerda (2/3) */}
                    <section className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-6">
                        <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                            <FaVolleyball className="w-4 h-4 text-emerald-600" />
                            <h2>A Quadra & Instalações</h2>
                        </div>

                        {/* Foto do Local com Overlay */}
                        <div className="relative h-56 w-full rounded-xl overflow-hidden bg-slate-800">
                            <img
                                src="https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1200&q=80"
                                alt="Quadra 2 - Piso Flutuante Amortecido"
                                className="w-full h-full object-cover opacity-85"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />

                            <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                                <div>
                                    <h3 className="text-white font-bold text-sm">
                                        Quadra 2 – Piso Flutuante Amortecido
                                    </h3>
                                    <p className="text-slate-200 text-xs">
                                        Rede com altura oficial (2,43m mista) e antenas padrão
                                    </p>
                                </div>

                                <span className="inline-block bg-emerald-600/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md self-start sm:self-auto">
                                    AMBIENTE COBERTO CLIMATIZADO
                                </span>
                            </div>
                        </div>

                        {/* Comodidades Inclusas */}
                        <div className="space-y-3">
                            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                COMODIDADES INCLUSAS NA TAXA
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                                    <FaSquareParking className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-slate-800">
                                            Estacionamento Gratuito
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                            Acesso pelo Portão 3 com validação digital
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                                    <FaShower className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-slate-800">
                                            Vestiário Completo
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                            Duchas aquecidas, armários e tomadas
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                                    <FaVolleyball className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-slate-800">
                                            Material Oficial Penalty 8.0
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                            3 bolas calibradas e manômetro disponível
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                                    <FaDroplet className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-slate-800">
                                            Cooler com Água Filtrada
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                            Bebedouro gelado ao lado do banco de reservas
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Regras de Partida & Políticas */}
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2.5">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                                <FiInfo className="w-4 h-4 text-slate-500" />
                                <h3>Regras de Partida & Políticas de Convivência</h3>
                            </div>

                            <ul className="space-y-1.5 text-[11px] text-slate-600 leading-relaxed">
                                <li>
                                    <strong className="text-slate-800">Calçado Obrigatório:</strong>{' '}
                                    Exige-se uso exclusivo de tênis esportivo limpo com sola que não
                                    deixe marcas no piso de madeira (non-marking).
                                </li>
                                <li>
                                    <strong className="text-slate-800">
                                        Cancelamento & Reembolso:
                                    </strong>{' '}
                                    Desistências com reembolso integral devem ser comunicadas pelo
                                    app até 24 horas de antecedência.
                                </li>
                                <li>
                                    <strong className="text-slate-800">Pontualidade:</strong>{' '}
                                    Tolerância máxima de 10 minutos após o horário oficial (19:00).
                                    O aquecimento ocorre entre 19:00 e 19:15.
                                </li>
                                <li>
                                    <strong className="text-slate-800">Espírito Esportivo:</strong>{' '}
                                    Partida amistosa (sets de 25 pontos com diferença mínima), sem
                                    discussões ásperas ou conduta antidesportiva.
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Coluna Direita (1/3): Localização em GPS */}
                    <aside className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-4">
                        <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                            <FiMapPin className="w-4 h-4 text-blue-600" />
                            <h2>Localização do Ginásio</h2>
                        </div>

                        {/* Mapa Interativo com Coordenadas Chumbadas */}
                        <div className="relative h-48 w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                            <iframe
                                title="Localização GPS do Ginásio"
                                src="https://maps.google.com/maps?q=-23.5819,-46.6897&z=16&output=embed"
                                className="w-full h-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>

                        <div className="space-y-1">
                            <p className="text-xs font-bold text-slate-900">
                                Esporte Clube Pinheiros
                            </p>
                            <p className="text-[11px] text-slate-500">
                                Rua Tucumã, 142 - Jardim Europa, São Paulo - SP
                            </p>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=-23.5819,-46.6897"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block pt-1 text-[11px] font-semibold text-emerald-600 hover:text-emerald-700">
                                Abrir rota no GPS ›
                            </a>
                        </div>
                    </aside>
                </div>

                {/* Lista de Atletas Confirmados */}
                <section className="lg:w-2/3 bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-base font-bold text-slate-900">
                                Atletas Confirmados
                            </h2>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                                12 / 12
                            </span>
                        </div>
                        <p className="text-xs text-slate-400">
                            Visualização Somente Leitura • Escalação da rodada
                        </p>
                    </div>

                    {/* Tabela Responsiva */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400">
                                    <th className="py-3 px-3">#</th>
                                    <th className="py-3 px-3">Atleta</th>
                                    <th className="py-3 px-3">Posição / Especialidade</th>
                                    <th className="py-3 px-3">Status Check-in</th>
                                    <th className="py-3 px-3 text-right">Rateio</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-xs">
                                {atletasConfirmados.map((athlete) => (
                                    <tr
                                        key={athlete.id}
                                        className={
                                            athlete.isUser
                                                ? 'bg-emerald-50/70'
                                                : 'hover:bg-slate-50/70 transition-colors'
                                        }>
                                        <td className="py-3.5 px-3 font-semibold text-slate-400">
                                            {athlete.id}
                                        </td>
                                        <td className="py-3.5 px-3">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                                                        athlete.isUser
                                                            ? 'bg-emerald-700 text-white'
                                                            : 'bg-blue-100 text-blue-700'
                                                    }`}>
                                                    {athlete.initials}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="font-bold text-slate-800">
                                                            {athlete.name}
                                                        </span>
                                                        {athlete.badge && (
                                                            <span
                                                                className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${athlete.badgeColor}`}>
                                                                {athlete.badge}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {athlete.role && (
                                                        <p className="text-[11px] text-emerald-700 font-medium">
                                                            {athlete.role}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-3 text-slate-600">
                                            {athlete.position}
                                        </td>
                                        <td className="py-3.5 px-3">
                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-700">
                                                <FiCheckCircle className="w-3 h-3" />
                                                {athlete.status}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-3 text-right font-semibold text-emerald-600">
                                            {athlete.payment}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Rodapé do Card: Organizador */}
                    <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                            LM
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-slate-900">
                                    Lucas Mendes
                                </span>
                                <FiShield className="w-3.5 h-3.5 text-emerald-600" />
                            </div>
                            <p className="text-[11px] text-slate-500 flex items-center gap-1">
                                <FaStar className="w-3 h-3 text-amber-400" />
                                <span>4.98 (64 partidas organizadas)</span>
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer Importado */}
            <Footer />
        </div>
    );
}

export default InformacoesQuadraAtleta;
