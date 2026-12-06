import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import RotaProtegida from './components/RotaProtegida';
import { Carregando } from './components/ui/Estados';

// Página inicial com vídeo (carrega junto, é a primeira tela)
import Inicio from './pages/Inicio';

// Tela mostrada se uma página não conseguir ser baixada (sem internet, por exemplo)
function FalhaAoCarregar() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="text-sm text-slate-600">Não foi possível carregar esta página. Verifique a conexão.</p>
            <button type="button" onClick={() => window.location.reload()} className="px-4 py-2 rounded-xl bg-[#056839] text-white text-sm font-semibold cursor-pointer">
                Tentar de novo
            </button>
        </main>
    );
}

// As demais páginas são baixadas só quando o usuário entra nelas (deixa o site mais leve).
// Se o site foi atualizado enquanto estava aberto, o arquivo antigo some: recarrega uma vez para pegar o novo.
const carregar = (importar) => lazy(() => importar()
    .then((modulo) => {
        sessionStorage.removeItem('recarregouPagina');
        return modulo;
    })
    .catch(() => {
        if (!sessionStorage.getItem('recarregouPagina')) {
            sessionStorage.setItem('recarregouPagina', 'sim');
            window.location.reload();
        }
        return { default: FalhaAoCarregar };
    }));

const ComunidadesAmigosAtleta = carregar(() => import('./pages/Atleta/ComunidadesAmigosAtleta'));
const EspacosQuadrasAtleta = carregar(() => import('./pages/Atleta/EspacosQuadrasAtleta'));
const ExplorarAtividadesAtleta = carregar(() => import('./pages/Atleta/ExplorarAtividadesAtleta'));
const InformacoesQuadraAtleta = carregar(() => import('./pages/Atleta/InformacoesQuadraAtleta'));
const MinhasAtividadesAtleta = carregar(() => import('./pages/Atleta/MinhasAtividadesAtleta'));
const PerfilAtleta = carregar(() => import('./pages/Atleta/PerfilAtleta'));

const EspacosOrganizador = carregar(() => import('./pages/Organizador/EspacosOrganizador'));
const EsportesOrganizador = carregar(() => import('./pages/Organizador/EsportesOrganizador'));
const EventosOrganizador = carregar(() => import('./pages/Organizador/EventosOrganizador'));
const ParticipantesOrganizador = carregar(() => import('./pages/Organizador/ParticipantesOrganizador'));
const PerfilOrganizador = carregar(() => import('./pages/Organizador/PerfilOrganizador'));

const Login = carregar(() => import('./pages/Login'));
const NaoEncontrada = carregar(() => import('./pages/NaoEncontrada'));

function App() {
    return (
        <BrowserRouter>
            <Suspense fallback={<Carregando texto="Carregando página..." />}>
                <Routes>
                    {/* Página inicial pública e Login / Criar conta */}
                    <Route path="/" element={<Inicio />} />
                    <Route path="/entrar" element={<Login />} />

                    {/* Rotas do Atleta (só entra quem fez login como atleta) */}
                    <Route path="/atleta/comunidades" element={<RotaProtegida papel="PARTICIPANTE"><ComunidadesAmigosAtleta /></RotaProtegida>} />
                    <Route path="/atleta/espacos" element={<RotaProtegida papel="PARTICIPANTE"><Layout><EspacosQuadrasAtleta /></Layout></RotaProtegida>} />
                    <Route path="/atleta/explorar" element={<RotaProtegida papel="PARTICIPANTE"><Layout><ExplorarAtividadesAtleta /></Layout></RotaProtegida>} />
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
