//resenha
import React, { useState } from 'react';
import { Search, Edit, Calendar, MapPin, CheckCircle2, UserPlus } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function ParticipantesOrganizador() {
  const [activeTab, setActiveTab] = useState('confirmados');

  // Mock de dados
  const participantes = [
    { id: 1, name: 'Rafael Monteiro', role: 'Goleiro', type: 'Mensalista', status: 'Confirmado', checkin: true, initials: 'RM', color: 'bg-indigo-100 text-indigo-700' },
    { id: 2, name: 'Thiago Silva', role: 'Fixo', type: 'Avulso', status: 'Confirmado', checkin: true, initials: 'TS', color: 'bg-emerald-100 text-emerald-700' },
    { id: 3, name: 'Camila Andrade', role: 'Ala', type: 'Mensalista', status: 'Pendente', checkin: false, initials: 'CA', color: 'bg-orange-100 text-orange-700' },
    { id: 4, name: 'Lucas Ferreira', role: 'Pivô', type: 'Mensalista', status: 'Confirmado', checkin: true, initials: 'LF', color: 'bg-blue-100 text-blue-700' },
    { id: 5, name: 'Bruno Pereira', role: 'Ala', type: 'Avulso', status: 'Pendente', checkin: false, initials: 'BP', color: 'bg-emerald-100 text-emerald-700' },
    { id: 6, name: 'Gabriel Souza', role: 'Goleiro', type: 'Mensalista', status: 'Confirmado', checkin: true, initials: 'GS', color: 'bg-slate-200 text-slate-700' },
  ];

  const listaEspera = [
    { id: 1, name: 'Mariana Costa', time: '14:22', position: '1º' },
    { id: 2, name: 'Felipe Rocha', time: '15:10', position: '2º' },
    { id: 3, name: 'Juliana Alves', time: '15:40', position: '3º' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-6">

            {/* Breadcrumb e Ação */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="text-sm text-slate-500">
                Atividades &gt; <span className="text-slate-800 font-medium">Futebol Society - Quarta 20h</span>
              </div>
              <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                <Edit size={16} /> Editar Evento
              </button>
            </div>

            {/* Card Principal do Evento */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col lg:flex-row justify-between gap-6">
              <div className="space-y-4 flex-1">
                <div className="flex gap-2">
                  <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div> CONFIRMADO
                  </span>
                  <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold">
                    <UserPlus size={12} /> 16/16 Vagas
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-slate-900">Futebol Society – Quarta 20h</h1>
                <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                  <span className="flex items-center gap-1"><Calendar size={16} /> Quarta-feira, 14 Mai • 20:00 – 21:30</span>
                  <span className="flex items-center gap-1"><MapPin size={16} /> Arena Parque Sul • Av. das Nações, 1420</span>
                </div>
                <div className="flex gap-4 pt-2">
                  <div className="bg-slate-50 rounded-xl p-3 flex-1 border border-slate-100">
                    <p className="text-xs text-slate-500 font-medium mb-1">Check-in Realizado</p>
                    <p className="text-xl font-bold text-emerald-600">11 <span className="text-sm text-slate-400 font-normal">/ 16</span></p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 flex-1 border border-slate-100">
                    <p className="text-xs text-slate-500 font-medium mb-1">Lista de Espera</p>
                    <p className="text-xl font-bold text-orange-500">4 <span className="text-sm text-slate-400 font-normal">atletas</span></p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 min-w-[250px] flex flex-col justify-center">
                <p className="text-xs text-slate-500 font-semibold mb-2 uppercase tracking-wider">Presença em Quadra</p>
                <p className="text-lg font-bold text-slate-800">11 confirmados</p>
                <p className="text-sm text-slate-500">no local</p>
              </div>
            </div>

            {/* Grid Principal */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Coluna Esquerda: Lista */}
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  {/* Tabs */}
                  <div className="flex border-b border-slate-200 px-4 pt-4 gap-6">
                    <button
                      onClick={() => setActiveTab('confirmados')}
                      className={`pb-3 text-sm font-medium border-b-2 flex items-center gap-2 ${activeTab === 'confirmados' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                    >
                      Participantes Confirmados <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">16</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('espera')}
                      className={`pb-3 text-sm font-medium border-b-2 flex items-center gap-2 ${activeTab === 'espera' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                    >
                      Lista de Espera Automática <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs">4</span>
                    </button>
                  </div>

                  {/* Filtro */}
                  <div className="p-4 border-b border-slate-100">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input type="text" placeholder="Filtrar atleta..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    </div>
                  </div>

                  {/* Tabela */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                        <tr>
                          <th className="px-6 py-3 font-medium">Atleta</th>
                          <th className="px-6 py-3 font-medium">Status</th>
                          <th className="px-6 py-3 font-medium">Check-in Presença</th>
                          <th className="px-6 py-3 font-medium text-center">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {participantes.map((atleta) => (
                          <tr key={atleta.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4 flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${atleta.color}`}>
                                {atleta.initials}
                              </div>
                              <div>
                                <p className="font-semibold text-slate-800">{atleta.name}</p>
                                <p className="text-xs text-slate-500">{atleta.role} • {atleta.type}</p>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${atleta.status === 'Confirmado' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                                {atleta.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              {atleta.checkin ? (
                                <button className="flex items-center gap-1.5 bg-emerald-800 text-white px-3 py-1.5 rounded-full text-xs font-medium">
                                  <CheckCircle2 size={14} /> Presente
                                </button>
                              ) : (
                                <button className="flex items-center gap-1.5 bg-slate-100 text-slate-600 hover:bg-slate-200 px-3 py-1.5 rounded-full text-xs font-medium transition-colors">
                                  <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-400"></div> Marcar Presença
                                </button>
                              )}
                            </td>
                            <td className="px-6 py-4 text-center">
                              <button className="text-red-400 hover:text-red-600 transition-colors">
                                <UserPlus size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 border-t border-slate-100 flex justify-between items-center text-sm text-slate-500 bg-slate-50/50">
                    <span>Mostrando 6 de 16 participantes confirmados</span>
                    <button className="text-blue-600 font-medium hover:underline">Ver todos os 16</button>
                  </div>
                </div>
              </div>

              {/* Coluna Direita: Lista de Espera e Mapa */}
              <div className="space-y-6">

                {/* Lista de Espera Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-slate-800">Lista de Espera</h3>
                    <div className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide flex items-center gap-1">
                       <CheckCircle2 size={12} /> Promoção Automática
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-600 mb-4 border border-slate-100">
                    <strong className="text-slate-800 block mb-1">Regra de negócio ativa:</strong>
                    Se qualquer participante confirmado cancelar sua vaga, o 1º da fila é promovido automaticamente e notificado via push.
                  </div>

                  <div className="space-y-3">
                    {listaEspera.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50/80 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-3">
                          <div className="text-xs font-bold text-slate-400 bg-white w-6 h-6 flex items-center justify-center rounded-full shadow-sm">{item.position}</div>
                          <div>
                            <p className="font-semibold text-sm text-slate-800">{item.name}</p>
                            <p className="text-xs text-slate-500">Entrou às {item.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mapa Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 overflow-hidden">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-800">Local da Partida</h3>
                    <div className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Quadra Society 1</div>
                  </div>
                  <div className="w-full h-40 rounded-xl overflow-hidden">
                    <MapContainer 
                      center={[-23.614, -46.707]} 
                      zoom={15} 
                      scrollWheelZoom={false}
                      className="h-full w-full"
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      <Marker position={[-23.614, -46.707]}>
                        <Popup>Arena Parque Sul • Quadra Society 1</Popup>
                      </Marker>
                    </MapContainer>
                  </div>
                  <p className="text-sm text-slate-600 font-medium mt-3">Arena Parque Sul • Estacionamento gratuito no local</p>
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
