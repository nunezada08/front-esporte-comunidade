import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import RotaProtegida from './components/RotaProtegida';
import { Carregando } from './components/ui/Estados';

// Página inicial / Login (carrega junto, é a primeira tela)
import Login from './pages/Login';

// As demais páginas são baixadas só quando o usuário entra nelas (deixa o site mais leve)
const ComunidadesAmigosAtleta = lazy(() => import('./pages/Atleta/ComunidadesAmigosAtleta'));
const EspacosQuadrasAtleta = lazy(() => import('./pages/Atleta/EspacosQuadrasAtleta'));
const InformacoesQuadraAtleta = lazy(() => import('./pages/Atleta/InformacoesQuadraAtleta'));
const MinhasAtividadesAtleta = lazy(() => import('./pages/Atleta/MinhasAtividadesAtleta'));
const PerfilAtleta = lazy(() => import('./pages/Atleta/PerfilAtleta'));

const EspacosOrganizador = lazy(() => import('./pages/Organizador/EspacosOrganizador'));
const EsportesOrganizador = lazy(() => import('./pages/Organizador/EsportesOrganizador'));
const EventosOrganizador = lazy(() => import('./pages/Organizador/EventosOrganizador'));
const ParticipantesOrganizador = lazy(() => import('./pages/Organizador/ParticipantesOrganizador'));
const PerfilOrganizador = lazy(() => import('./pages/Organizador/PerfilOrganizador'));

const NaoEncontrada = lazy(() => import('./pages/NaoEncontrada'));

function App() {
    return (
        <BrowserRouter>
            <Suspense fallback={<Carregando texto="Carregando página..." />}>
                <Routes>
                    {/* Rota Principal (Login) */}
                    <Route path="/" element={<Login />} />

                    {/* Rotas do Atleta (só entra quem fez login como atleta) */}
                    <Route path="/atleta/comunidades" element={<RotaProtegida papel="PARTICIPANTE"><ComunidadesAmigosAtleta /></RotaProtegida>} />
                    <Route path="/atleta/espacos" element={<RotaProtegida papel="PARTICIPANTE"><Layout><EspacosQuadrasAtleta /></Layout></RotaProtegida>} />
                    <Route path="/atleta/quadra" element={<RotaProtegida papel="PARTICIPANTE"><InformacoesQuadraAtleta /></RotaProtegida>} />
                    <Route path="/atleta/atividades" element={<RotaProtegida papel="PARTICIPANTE"><Layout><MinhasAtividadesAtleta /></Layout></RotaProtegida>} />
                    <Route path="/atleta/perfil" element={<RotaProtegida papel="PARTICIPANTE"><Layout><PerfilAtleta /></Layout></RotaProtegida>} />

                    {/* Rotas do Organizador (só entra quem fez login como organizador) */}
                    <Route path="/organizador/espacos" element={<RotaProtegida papel="ORGANIZADOR"><Layout><EspacosOrganizador /></Layout></RotaProtegida>} />
                    <Route path="/organizador/esportes" element={<RotaProtegida papel="ORGANIZADOR"><Layout><EsportesOrganizador /></Layout></RotaProtegida>} />
                    <Route path="/organizador/eventos" element={<RotaProtegida papel="ORGANIZADOR"><Layout><EventosOrganizador /></Layout></RotaProtegida>} />
                    <Route path="/organizador/participantes" element={<RotaProtegida papel="ORGANIZADOR"><ParticipantesOrganizador /></RotaProtegida>} />
                    <Route path="/organizador/perfil" element={<RotaProtegida papel="ORGANIZADOR"><Layout><PerfilOrganizador /></Layout></RotaProtegida>} />

                    {/* Página não encontrada (404) */}
                    <Route path="*" element={<NaoEncontrada />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

export default App;
