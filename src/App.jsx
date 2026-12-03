import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import RotaProtegida from './components/RotaProtegida';

// Página inicial / Login
import Login from './pages/Login';

// Páginas do Atleta

import ComunidadesAmigosAtleta from './pages/Atleta/ComunidadesAmigosAtleta';
import EspacosQuadrasAtleta from './pages/Atleta/EspacosQuadrasAtleta';
import InformacoesQuadraAtleta from './pages/Atleta/InformacoesQuadraAtleta';
import MinhasAtividadesAtleta from './pages/Atleta/MinhasAtividadesAtleta';
import PerfilAtleta from './pages/Atleta/PerfilAtleta';

// Páginas do Organizador
import EspacosOrganizador from './pages/Organizador/EspacosOrganizador';
import EsportesOrganizador from './pages/Organizador/EsportesOrganizador';
import EventosOrganizador from './pages/Organizador/EventosOrganizador';
import ParticipantesOrganizador from './pages/Organizador/ParticipantesOrganizador.jsx';
import PerfilOrganizador from './pages/Organizador/PerfilOrganizador';

function App() {
    return (
        <BrowserRouter>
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

                {/* Rota para página não encontrada (404) */}
                <Route path="*" element={<h1>Página não encontrada</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
