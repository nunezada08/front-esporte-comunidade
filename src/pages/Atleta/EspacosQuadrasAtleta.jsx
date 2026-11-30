import React from 'react';
import { 
  Trophy, 
  Volleyball, 
  Dribbble, 
  Footprints, 
  Sun, 
  ArrowRight, 
  Info, 
  ChevronRight,
  Timer,
  Flag,
  LayoutGrid
} from 'lucide-react';

const modalidades = [
  {
    id: 'futebol',
    titulo: 'Futebol',
    descricao: 'Society, Campo Oficial e Futsal coberto',
    badgeTexto: '8 quadras e campos',
    linkTexto: 'Ver locais de Futebol',
    iconePrincipal: Trophy,
    iconeSecundario: LayoutGrid,
    corIcone: 'text-emerald-700',
    bgIcone: 'bg-emerald-100/80',
    imagemFundo: 'https://images.unsplash.com/photo-1518605368461-1ee7e543666d?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'volei',
    titulo: 'Vôlei',
    descricao: 'Quadra Coberta, Piso Vinílico e Areia',
    badgeTexto: '5 quadras ativas',
    linkTexto: 'Ver locais de Vôlei',
    iconePrincipal: Volleyball,
    iconeSecundario: Info,
    corIcone: 'text-blue-700',
    bgIcone: 'bg-blue-100/80',
    imagemFundo: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'basquete',
    titulo: 'Basquete',
    descricao: 'Quadra Completa, 3×3 e Meia Quadra',
    badgeTexto: '4 ginásios e tabelas',
    linkTexto: 'Ver locais de Basquete',
    iconePrincipal: Dribbble,
    iconeSecundario: Flag,
    corIcone: 'text-amber-700',
    bgIcone: 'bg-amber-100/80',
    imagemFundo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'corrida',
    titulo: 'Corrida',
    descricao: 'Pistas de Atletismo e Circuitos em Parques',
    badgeTexto: '3 circuitos mapeados',
    linkTexto: 'Ver pontos de Corrida',
    iconePrincipal: Footprints,
    iconeSecundario: Timer,
    corIcone: 'text-emerald-700',
    bgIcone: 'bg-emerald-100/80',
    imagemFundo: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'beach-tennis',
    titulo: 'Beach Tennis',
    descricao: 'Arenas de Areia Fina e Iluminação Noturna',
    badgeTexto: '6 quadras de areia',
    linkTexto: 'Ver arenas de Beach Tennis',
    iconePrincipal: Sun,
    iconeSecundario: Flag,
    corIcone: 'text-blue-700',
    bgIcone: 'bg-blue-100/80',
    imagemFundo: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&q=80&w=600',
  },
];

export default function EsportesHub() {
  const handleSelectModalidade = (id) => {
    console.log(`Modalidade selecionada: ${id}`);
    // Adicione aqui a navegação ou filtro para "Espaços & Quadras"
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] p-6 md:p-10 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Cabeçalho da Seção */}
        <div className="mb-8">
          <span className="inline-block px-3 py-1 mb-3 text-[11px] font-bold tracking-wider text-indigo-600 uppercase bg-indigo-100/80 rounded-full">
            HUB DE MODALIDADES
          </span>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Esportes
          </h1>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl leading-relaxed">
            Selecione uma modalidade para filtrar e visualizar os espaços, quadras e centros esportivos disponíveis em tempo real.
          </p>
        </div>

        {/* Grid de Cards das Modalidades */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {modalidades.map((item) => {
            const IconePrincipal = item.iconePrincipal;
            const IconeSecundario = item.iconeSecundario;

            return (
              <div
                key={item.id}
                onClick={() => handleSelectModalidade(item.id)}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[230px]"
              >
                {/* Imagem de Fundo com Efeito Marca d'Água */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:opacity-25 group-hover:scale-105 transition-all duration-500 pointer-events-none"
                  style={{ backgroundImage: `url(${item.imagemFundo})` }}
                />
                {/* Gradiente suave para garantir legibilidade do texto */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/80 to-white/95 pointer-events-none" />

                {/* Conteúdo Superior do Card */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-5">
                    {/* Ícone Principal */}
                    <div className={`w-11 h-11 rounded-xl ${item.bgIcone} ${item.corIcone} flex items-center justify-center shadow-xs`}>
                      <IconePrincipal className="w-5 h-5" />
                    </div>

                    {/* Badge Superior Direito */}
                    <span className="px-3 py-1 text-xs font-medium text-slate-600 bg-slate-100/90 backdrop-blur-xs rounded-full border border-slate-200/50">
                      {item.badgeTexto}
                    </span>
                  </div>

                  {/* Título e Subtítulo */}
                  <h2 className="text-lg font-bold text-slate-800 mb-1">
                    {item.titulo}
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.descricao}
                  </p>
                </div>

                {/* Rodapé do Card */}
                <div className="relative z-10 flex items-center justify-between pt-6 mt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 group-hover:text-blue-700 transition-colors">
                    {item.linkTexto}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>

                  {/* Ícone Circular no Canto Inferior Direito */}
                  <div className="w-8 h-8 rounded-full bg-slate-100/90 text-slate-500 flex items-center justify-center border border-slate-200/60">
                    <IconeSecundario className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner Inferior - Dica do Organizador */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Dica do Organizador
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                Ao selecionar uma modalidade acima, a aba <strong className="font-semibold text-slate-700">Espaços & Quadras</strong> é aberta automaticamente já filtrada pelo esporte escolhido.
              </p>
            </div>
          </div>

          <button
            onClick={() => handleSelectModalidade('todas')}
            className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-indigo-600 bg-indigo-50/90 hover:bg-indigo-100 rounded-lg transition-colors shrink-0 self-end sm:self-auto cursor-pointer"
          >
            Ver Todas as Quadras
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </main>
  );
}