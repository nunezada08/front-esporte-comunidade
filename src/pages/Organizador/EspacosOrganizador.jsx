import { FiSearch, FiMapPin, FiStar, FiFilter, FiClock, FiAward } from 'react-icons/fi';
// CORREÇÃO: Nomes atualizados para o Font Awesome 6 (fa6)
import { FaFutbol, FaVolleyball, FaBasketball } from 'react-icons/fa6';

// Dados mockados das quadras
const courts = [
    {
        id: 1,
        name: 'Arena Parque Sul - Quadra Society 1',
        address: 'Av. das Nações Unidas, 1850 - Santo Amaro',
        rating: 4.8,
        reviews: 124,
        tags: [
            'Iluminação LED',
            'Vestiário com Chuveiro',
            'Churrasqueira',
            'Estacionamento Grátis',
        ],
        schedule: [
            { time: '14:00 - 15:45', available: true },
            { time: '16:00 - 17:00', available: true },
            { time: '21:00 - 22:30', available: true },
            { time: '22:30 - 23:30', available: false },
        ],
        price: 'R$ 180',
        priceUnit: '/hora',
        image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800&q=80',
        sport: 'Futebol Society',
        sportIcon: FaFutbol, // <-- Corrigido para ícone de futebol (semanticamente correto)
    },
    {
        id: 2,
        name: 'Complexo Vila Olímpia - Arena 2 (Beach Tennis)',
        address: 'Rua Peixoto, 142 - Vila Olímpia',
        rating: 4.9,
        reviews: 98,
        tags: ['Areia Tratada', 'Ducha Externa', 'Empréstimo de Raquetes', 'Bar & Lounge'],
        schedule: [
            { time: '10:00 - 11:00', available: true },
            { time: '16:00 - 16:30', available: true },
            { time: '17:30 - 18:30', available: true },
        ],
        price: 'R$ 120',
        priceUnit: '/hora',
        image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80',
        sport: 'Beach Tennis',
        sportIcon: FaVolleyball, // <-- Corrigido: FaVolleyballBall não existe no fa6
    },
    {
        id: 3,
        name: 'Ginásio Clube Pinheiros - Quadra Poliesportiva',
        address: 'Rua Tucumã, 141 - Jardim Europa',
        rating: 5.0,
        reviews: 210,
        tags: ['Piso Flutuante', 'Tabelas Oficiais', 'Arquivo Climatizado', 'Placar Eletrônico'],
        schedule: [
            { time: '13:00 - 14:00', available: true },
            { time: '18:00 - 19:00', available: true },
            { time: '20:00 - 21:00', available: true },
        ],
        price: 'R$ 160',
        priceUnit: '/hora',
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
        sport: 'Ginásio Coberto',
        sportIcon: FaBasketball, // <-- Já estava correto
    },
];

const recentPlaces = [
    { name: 'Arena Parque Sul', type: 'Quadra Society 1 • 21:00 às 22:30', days: 'Terça passada' },
    { name: 'Vila Olímpia Sand Club', type: 'Arena 1 • Beach Tennis em Duplas', days: 'Ontem' },
    { name: 'Playball Ipiranga', type: 'Quadra Coberta 4 • Fun 7', days: '28 de Setembro' },
];

const filterChips = [
    { label: 'Todos os Ambientes', active: true },
    { label: 'Quadras de Areia (Beach Tennis / Futevôlei)', active: false },
    { label: 'Campo Society (Gramado Sintético)', active: false },
    { label: 'Quadras Cobertas (Basquete / Vôlei)', active: false },
];

export function EspacosOrganizador() {
    return (
        <div className="flex gap-8">
            {/* Conteúdo Principal */}
            <div className="flex-1">
                {/* Cabeçalho da Página */}
                <div className="flex items-start justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            Espaços & Quadras Disponíveis
                        </h1>
                        <p className="mt-2 text-sm text-slate-500 max-w-2xl">
                            Consulte quadras parceiras, horários vagos e reserve seu espaço para
                            jogar com a sua galera em poucos cliques.
                        </p>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2 text-center">
                        <span className="text-2xl font-bold text-emerald-700">32</span>
                        <span className="block text-xs font-medium text-emerald-600">Quadras</span>
                        <span className="block text-[10px] text-slate-500">em toda a região</span>
                    </div>
                </div>

                {/* Barra de Filtros */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="flex-1 relative">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Nome de arena, condomínio ou clube..."
                            className="w-full h-11 rounded-xl bg-white border border-slate-200 pl-11 pr-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                        />
                    </div>
                    <select className="h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer">
                        <option>Todas as Regiões</option>
                        <option>Zona Sul</option>
                        <option>Zona Oeste</option>
                        <option>Centro</option>
                    </select>
                    <select className="h-11 rounded-xl bg-white border border-slate-200 px-4 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer">
                        <option>Hoje (16 de Outubro)</option>
                        <option>Amanhã</option>
                        <option>Esta Semana</option>
                    </select>

                    <button
                        type="button"
                        className="h-11 rounded-xl bg-white border border-slate-200 px-4 flex items-center gap-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all">
                        <FiFilter className="w-4 h-4" />
                        Filtros
                    </button>
                </div>

                {/* Chips de Filtro */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {filterChips.map((chip) => (
                        <button
                            key={chip.label}
                            type="button"
                            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                                chip.active
                                    ? 'bg-emerald-500 text-white shadow-sm'
                                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}>
                            {chip.label}
                        </button>
                    ))}
                </div>

                {/* Lista de Quadras */}
                <div className="space-y-6">
                    {courts.map((court) => {
                        const SportIcon = court.sportIcon;
                        return (
                            <div
                                key={court.id}
                                className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-md transition-all">
                                {/* Imagem da Quadra */}
                                <div className="relative h-56 bg-slate-200">
                                    <img
                                        src={court.image}
                                        alt={court.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5 flex items-center gap-2">
                                        <SportIcon className="w-4 h-4 text-emerald-600" />
                                        <span className="text-xs font-semibold text-slate-800">
                                            {court.sport}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5">
                                        <span className="text-xs text-slate-500">a partir de</span>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-lg font-bold text-emerald-700">
                                                {court.price}
                                            </span>
                                            <span className="text-xs text-slate-500">
                                                {court.priceUnit}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Informações */}
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">
                                                {court.name}
                                            </h3>
                                            <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
                                                <FiMapPin className="w-3.5 h-3.5" />
                                                {court.address}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 bg-emerald-50 rounded-lg px-2 py-1">
                                            <FiStar className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                                            <span className="text-sm font-bold text-emerald-700">
                                                {court.rating}
                                            </span>
                                            <span className="text-xs text-slate-500">
                                                ({court.reviews} avaliações)
                                            </span>
                                        </div>
                                    </div>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {court.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-50 text-xs font-medium text-slate-600">
                                                <FiAward className="w-3 h-3 text-emerald-600" />
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Horários */}
                                    <div className="mb-4">
                                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
                                            <FiClock className="w-3.5 h-3.5" />
                                            Horários livres hoje (16/Out):
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {court.schedule.map((slot) => (
                                                <button
                                                    key={slot.time}
                                                    type="button"
                                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                                        slot.available
                                                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                                                            : 'bg-slate-100 text-slate-400 line-through cursor-not-allowed'
                                                    }`}>
                                                    {slot.time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Botão Reservar */}
                                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                        <span className="text-xs text-slate-500">
                                            {court.id === 2
                                                ? 'Reserve poucas vagas'
                                                : 'Selecione para avançar'}
                                        </span>
                                        <button
                                            type="button"
                                            className="h-10 px-6 rounded-xl bg-emerald-500 text-white text-sm font-semibold hover:bg-emerald-600 transition-all shadow-sm flex items-center gap-2">
                                            Reservar Horário
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Sidebar Direita - Onde você já jogou */}
            <aside className="w-80 shrink-0">
                <div className="bg-white rounded-2xl border border-slate-100 p-6 sticky top-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-bold text-slate-900">Onde você já jogou</h2>
                        <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">
                            Recentes
                        </span>
                    </div>

                    <div className="space-y-3">
                        {recentPlaces.map((place, index) => (
                            <div
                                key={index}
                                className="p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 transition-all cursor-pointer group">
                                <div className="flex items-start justify-between mb-1">
                                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                                        {place.name}
                                    </h3>
                                    <span className="text-[10px] text-slate-400">{place.days}</span>
                                </div>
                                <p className="text-xs text-slate-500">{place.type}</p>
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="w-full mt-4 h-10 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-all">
                        Ver histórico completo
                    </button>
                </div>
            </aside>
        </div>
    );
}
