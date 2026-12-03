
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listarEventos } from '../../services/esporteService';
import GerenciarModalidades from '../../components/GerenciarModalidades';

// Modalidades do banco que entram em cada card
const GRUPOS = {
  futebol: ['Futebol', 'Futsal'],
  volei: ['Vôlei', 'Vôlei de Praia', 'Futevôlei'],
  basquete: ['Basquete'],
  corrida: ['Corrida'],
  beach: ['Beach Tennis'],
};

export default function EsportesOrganizador() {
  const navigate = useNavigate();
  const [eventos, setEventos] = useState([]);

  // Partidas abertas (futuras) de todas as modalidades
  useEffect(() => {
    listarEventos({ periodo: 'futuros', status: 'ATIVO', limit: 100 })
      .then((resposta) => setEventos(resposta.data))
      .catch(() => setEventos([]));
  }, []);

  const contar = (grupo) => {
    const total = eventos.filter((e) => GRUPOS[grupo].includes(e.categoria?.nome)).length;
    return `${total} ${total === 1 ? 'partida aberta' : 'partidas abertas'}`;
  };

  const abrirEspacos = () => navigate('/organizador/espacos');

  return (
    <main className="min-h-screen bg-[#f4f7fb] px-6 py-8 md:px-10 text-slate-800 font-sans">
      {/* Cabeçalho da Seção */}
      <header className="mb-8">
        <span className="inline-block bg-indigo-100 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full mb-3">
          HUB DE MODALIDADES
        </span>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
          Esportes
        </h1>
        <p className="text-sm text-slate-500 max-w-xl leading-relaxed">
          Selecione uma modalidade para filtrar e visualizar os espaços, quadras e centros esportivos disponíveis em tempo real.
        </p>
      </header>

      {/* Grid de Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        
        {/* CARD 1: FUTEBOL */}
        <div onClick={abrirEspacos} className="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer min-h-[215px] flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 hover:border-slate-300">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15 transition-all duration-500 group-hover:scale-105 group-hover:opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=800&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/90 to-white/95" />

          <div className="relative z-10 p-5 flex flex-col justify-between flex-1">
            <div className="flex justify-between items-start mb-5">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-green-100 text-green-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <span className="bg-white/90 border border-slate-200 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full">
                {contar('futebol')}
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900 mb-1">
                Futebol
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Society, Campo Oficial e Futsal coberto
              </p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue-600 transition-all duration-200 group-hover:gap-2.5">
                Ver locais de Futebol <span>→</span>
              </span>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
              </svg>
            </div>
          </div>
        </div>

        {/* CARD 2: VÔLEI */}
        <div onClick={abrirEspacos} className="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer min-h-[215px] flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 hover:border-slate-300">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15 transition-all duration-500 group-hover:scale-105 group-hover:opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=800&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/90 to-white/95" />

          <div className="relative z-10 p-5 flex flex-col justify-between flex-1">
            <div className="flex justify-between items-start mb-5">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-blue-100 text-blue-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 12L4.93 4.93M12 12l7.07-7.07M12 12v10" />
                </svg>
              </div>
              <span className="bg-white/90 border border-slate-200 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full">
                {contar('volei')}
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900 mb-1">
                Vôlei
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Quadra Coberta, Piso Vinílico e Areia
              </p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue-600 transition-all duration-200 group-hover:gap-2.5">
                Ver locais de Vôlei <span>→</span>
              </span>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" />
              </svg>
            </div>
          </div>
        </div>

        {/* CARD 3: BASQUETE */}
        <div onClick={abrirEspacos} className="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer min-h-[215px] flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 hover:border-slate-300">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15 transition-all duration-500 group-hover:scale-105 group-hover:opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/90 to-white/95" />

          <div className="relative z-10 p-5 flex flex-col justify-between flex-1">
            <div className="flex justify-between items-start mb-5">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-amber-100 text-amber-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
                </svg>
              </div>
              <span className="bg-white/90 border border-slate-200 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full">
                {contar('basquete')}
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900 mb-1">
                Basquete
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Quadra Completa, 3×3 e Meia Quadra
              </p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue-600 transition-all duration-200 group-hover:gap-2.5">
                Ver locais de Basquete <span>→</span>
              </span>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* CARD 4: CORRIDA */}
        <div onClick={abrirEspacos} className="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer min-h-[215px] flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 hover:border-slate-300">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15 transition-all duration-500 group-hover:scale-105 group-hover:opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/90 to-white/95" />

          <div className="relative z-10 p-5 flex flex-col justify-between flex-1">
            <div className="flex justify-between items-start mb-5">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-emerald-100 text-emerald-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M13 4v6l4 2M10 14l-3 6M15 14l2 6M9 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0z" />
                </svg>
              </div>
              <span className="bg-white/90 border border-slate-200 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full">
                {contar('corrida')}
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900 mb-1">
                Corrida
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Pistas de Atletismo e Circuitos em Parques
              </p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue-600 transition-all duration-200 group-hover:gap-2.5">
                Ver pontos de Corrida <span>→</span>
              </span>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="13" r="8" />
                <path d="M12 9v4l2 2M10 2h4" />
              </svg>
            </div>
          </div>
        </div>

        {/* CARD 5: BEACH TENNIS */}
        <div onClick={abrirEspacos} className="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer min-h-[215px] flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 hover:border-slate-300">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15 transition-all duration-500 group-hover:scale-105 group-hover:opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=800&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/90 to-white/95" />

          <div className="relative z-10 p-5 flex flex-col justify-between flex-1">
            <div className="flex justify-between items-start mb-5">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-sky-100 text-sky-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="6" />
                  <path d="M15.5 15.5L21 21" />
                </svg>
              </div>
              <span className="bg-white/90 border border-slate-200 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full">
                {contar('beach')}
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900 mb-1">
                Beach Tennis
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Arenas de Areia Fina e Iluminação Noturna
              </p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue-600 transition-all duration-200 group-hover:gap-2.5">
                Ver arenas de Beach Tennis <span>→</span>
              </span>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" />
              </svg>
            </div>
          </div>
        </div>

      </section>

      {/* Banner de Dica do Organizador */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-0.5">
              Dica do Organizador
            </h3>
            <p className="text-xs text-slate-500">
              Ao selecionar uma modalidade acima, a aba{' '}
              <strong className="font-semibold text-slate-700">
                Espaços & Quadras
              </strong>{' '}
              é aberta automaticamente já filtrada pelo esporte escolhido.
            </p>
          </div>
        </div>

        <button onClick={abrirEspacos} className="inline-flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer">
          Ver Todas as Quadras <span>›</span>
        </button>
      </section>

      <GerenciarModalidades />
    </main>
  );
}