//resenha
import React, { useState } from 'react';
import { Search, UserPlus, MapPin, CheckCircle2, Shield, Star, Users, Calendar, ArrowRight, Settings2 } from 'lucide-react';

import React, { useState } from 'react';
import { Search, UserPlus, MapPin, CheckCircle2, Shield, Star, Users, Calendar, ArrowRight, Settings2 } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function ComunidadesAmigosAtleta() {
  const [activeTab, setActiveTab] = useState('atletas');

  const tags = ['Futebol Society', 'Beach Tennis', 'Basquete', 'Só Goleiros'];

  const grupos = [
    {
      id: 1, sport: 'Futebol Society', rating: '4.8', title: 'Pelada dos Amigos do Ibirapuera',
      desc: 'Jogos organizados com coletes, súmula digital e...',
      schedule: 'Terças & Quintas • 19:30', members: '48 membros • Nível Intermediário',
      avatars: ['LM', 'RA'], btnColor: 'bg-emerald-600 hover:bg-emerald-700', btnText: 'Solicitar Entrada'
    },
    {
      id: 2, sport: 'Beach Tennis', rating: '4.9', title: 'Circuito Beach Tennis SP',
      desc: 'Comunidade de duplas mistas, torneios mensais...',
      schedule: 'Torneios Mensais & Abertos', members: '120 membros • Misto (A, B e C)',
      avatars: ['AL', 'VI'], btnColor: 'bg-blue-600 hover:bg-blue-700', btnText: 'Entrar no Grupo'
    },
    {
      id: 3, sport: 'Basquete 3x3', rating: '4.7', title: 'Basquete 3x3 Street Club',
      desc: 'Rachões dinâmicos em meia quadra, disputas no sistema...',
      schedule: 'Sábados e Domingos • Manhã', members: '34 membros • Aberto a todos',
      avatars: ['FD', 'GK'], btnColor: 'bg-slate-100 hover:bg-slate-200 text-slate-700', btnText: 'Pedir Vaga', isOutline: true
    }
  ];

  const atletas = [
    { id: 1, name: 'Gabriel Monteiro', location: 'Vila Mariana, SP (1.8 km de você)', initials: 'GM', color: 'bg-emerald-600 text-white', sports: ['Futebol Society', 'Goleiro Fixo'], level: 'Nível Avançado', bio: '"Goleiro que não fura. Disponível para jogos noturnos e ligas amadoras."', btnColor: 'bg-emerald-700 hover:bg-emerald-800', btnText: 'Convidar para Jogo' },
    { id: 2, name: 'Camila Castro', location: 'Moema, SP (2.4 km de você)', initials: 'CC', color: 'bg-blue-600 text-white', sports: ['Beach Tennis', 'Lado Esquerdo / Fundo'], level: 'Categoria B', bio: '"Treino regular às quartas pela manhã e finais de semana na Arena Ibirapuera."', btnColor: 'bg-blue-600 hover:bg-blue-700', btnText: 'Conectar & Convidar' },
    { id: 3, name: 'Thiago Faria', location: 'Saúde, SP (3.1 km de você)', initials: 'TF', color: 'bg-slate-200 text-slate-700', sports: ['Futebol Society', 'Zagueiro / Volante'], level: 'Intermediário+', bio: '"Jogo leal, boa saída de bola e pontualidade sempre nos jogos semanais."', btnColor: 'bg-slate-100 hover:bg-slate-200 text-slate-700', btnText: 'Convidar para Jogo', isOutline: true },
    { id: 4, name: 'Bruno Rezende', location: 'Jardins, SP (4.0 km de você)', initials: 'BR', color: 'bg-orange-200 text-orange-800', sports: ['Basquete 3x3 / 5x5', 'Armador / Ala'], level: 'Avançado', bio: '"Procuro rachas intensos aos domingos de manhã ou treinos de arremesso."', btnColor: 'bg-slate-100 hover:bg-slate-200 text-slate-700', btnText: 'Convidar para Jogo', isOutline: true }
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">

            {/* Header Hero */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50 w-fit px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  REDE ATIVA • SÃO PAULO SUL
                  <span className="text-slate-500 border-l border-emerald-200 pl-2 ml-1">1.240 Atletas Conectados</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">Comunidade Esportiva & Parceiros de Treino</h1>
                <p className="text-slate-500 max-w-2xl text-lg">Conecte-se com mais de 1.200 atletas na sua região, encontre duplas e entre para grupos ativos.</p>
              </div>
              <button className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm">
                <UserPlus size={18} className="text-blue-600" /> Convidar Amigos
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-200 gap-6">
              <button className="pb-3 text-sm font-medium border-b-2 border-blue-600 text-blue-700 flex items-center gap-2">
                <Users size={16} /> Atletas na Região <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">84 novos</span>
              </button>
              <button className="pb-3 text-sm font-medium border-b-2 border-transparent text-slate-500 hover:text-slate-700 flex items-center gap-2">
                <Shield size={16} /> Meus Grupos
              </button>
              <button className="pb-3 text-sm font-medium border-b-2 border-transparent text-slate-500 hover:text-slate-700 flex items-center gap-2">
                <Star size={16} /> Ranking & Conquistas
              </button>
            </div>

            {/* Filtros */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 flex-1 w-full relative">
                <Search className="absolute left-3 text-slate-400" size={18} />
                <input type="text" placeholder="Buscar por nome, modalidade (ex: Goleiro, Zagueiro)..." className="w-full pl-10 pr-4 py-2 bg-transparent border-none focus:outline-none text-sm text-slate-700" />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 px-2 md:px-0">
                {tags.map((tag, index) => (
                  <button key={index} className="whitespace-nowrap px-4 py-1.5 rounded-lg text-sm font-medium bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors">
                    {tag}
                  </button>
                ))}
                <button className="p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-100 ml-auto md:ml-0">
                  <Settings2 size={16} />
                </button>
              </div>
            </div>

            {/* Grid de Conteúdo Principal */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">

              {/* Coluna Esquerda (Grupos e Atletas) */}
              <div className="xl:col-span-3 space-y-10">

                {/* Grupos Recomendados */}
                <section>
                  <div className="flex justify-between items-end mb-6">
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                      <Users className="text-blue-600" /> Grupos & Comunidades Recomendadas para Você
                    </h2>
                    <a href="#" className="text-sm font-medium text-blue-600 hover:underline flex items-center gap-1">Ver todos (18) <ArrowRight size={16} /></a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {grupos.map((grupo) => (
                      <div key={grupo.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                          <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-md">{grupo.sport}</span>
                          <span className="text-xs font-bold text-amber-500 flex items-center gap-1"><Star size={12} className="fill-amber-500"/> {grupo.rating}</span>
                        </div>
                        <h3 className="font-bold text-slate-800 text-lg mb-2">{grupo.title}</h3>
                        <p className="text-sm text-slate-500 mb-4 flex-1">{grupo.desc}</p>

                        <div className="space-y-2 mb-4">
                          <p className="text-xs text-slate-600 flex items-center gap-1.5"><Calendar size={14} className="text-slate-400" /> {grupo.schedule}</p>
                          <p className="text-xs text-slate-600 flex items-center gap-1.5"><Users size={14} className="text-slate-400" /> {grupo.members}</p>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                          <div className="flex -space-x-2">
                            {grupo.avatars.map((avatar, i) => (
                              <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">{avatar}</div>
                            ))}
                            <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">+{grupo.id === 1 ? '46' : grupo.id === 2 ? '118' : '32'}</div>
                          </div>
                          <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${grupo.btnColor} ${grupo.isOutline ? 'border border-slate-200' : 'text-white'}`}>
                            {grupo.btnText}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Atletas / Parceiros */}
                <section>
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <UserPlus className="text-emerald-600" /> Atletas da Comunidade & Encontrar Parceiros
                      </h2>
                      <p className="text-sm text-slate-500 mt-1">Jogadores verificados com índice de compromisso, posições táticas e avaliação pós-jogo.</p>
                    </div>
                    <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full hidden sm:block">Exibindo 6 parceiros compatíveis</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {atletas.map((atleta) => (
                      <div key={atleta.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-4 mb-3">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${atleta.color}`}>
                            {atleta.initials}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-slate-800 text-lg leading-tight">{atleta.name}</h3>
                            <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><MapPin size={12} /> {atleta.location}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-3">
                          {atleta.sports.map((sport, i) => (
                            <span key={i} className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-md">{sport}</span>
                          ))}
                          <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded-md">{atleta.level}</span>
                        </div>

                        <p className="text-sm text-slate-600 italic mb-5 flex-1">{atleta.bio}</p>

                        <div className="flex gap-2">
                          <button className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-colors ${atleta.btnColor} ${atleta.isOutline ? 'border border-slate-200' : 'text-white'}`}>
                            <Users size={16} /> {atleta.btnText}
                          </button>
                          <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors">
                            <UserPlus size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-center">
                    <button className="bg-white border border-slate-200 text-slate-700 px-6 py-2.5 rounded-full text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
                      Carregar mais 18 atletas na região
                    </button>
                  </div>
                </section>

              </div>

              {/* Coluna Direita (Perfil) */}
              <div className="hidden xl:block space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-center">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Meu Perfil na Comunidade</p>
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="w-full h-full rounded-2xl bg-emerald-700 flex items-center justify-center text-white font-bold text-3xl shadow-inner">
                      RS
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm">
                      <CheckCircle2 size={24} className="text-emerald-500 fill-emerald-100" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">Rodrigo Silva</h3>
                  <p className="text-sm text-slate-500 mb-1">Atleta Confiável • Mensalista Quadra 3</p>
                  <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1 rounded-full mt-2">Atacante / Ponta Esquerda</span>
                </div>
              </div>

            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
