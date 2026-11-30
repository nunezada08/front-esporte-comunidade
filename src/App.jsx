import { BrowserRouter, Routes, Route } from 'react-router-dom';

import '../src/pages/Organizador/EsportesOrganizador.jsx'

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
import ParticipantesOrganizador from './pages/Organizador/ParticipantesOrganizador.jsx';
import PerfilOrganizador from './pages/Organizador/PerfilOrganizador';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Rota Principal (Login) */}
                <Route path="/" element={<Login />} />

                {/* Rotas do Atleta */}
                <Route path="/atleta/comunidades" element={<ComunidadesAmigosAtleta />} />
                <Route path="/atleta/espacos" element={<EspacosQuadrasAtleta />} />
                <Route path="/atleta/quadra" element={<InformacoesQuadraAtleta />} />
                <Route path="/atleta/atividades" element={<MinhasAtividadesAtleta />} />
                <Route path="/atleta/perfil" element={<PerfilAtleta />} />

                {/* Rotas do Organizador */}
                <Route path="/organizador/espacos" element={<EspacosOrganizador />} />
                <Route path="/organizador/esportes" element={<EsportesOrganizador />} />
                <Route path="/organizador/participantes" element={<ParticipantesOrganizador />} />
                <Route path="/organizador/perfil" element={<PerfilOrganizador />} />

                {/* Rota para página não encontrada (404) */}
                <Route path="*" element={<h1>Página não encontrada</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
