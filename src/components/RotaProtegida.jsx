import { Navigate } from 'react-router-dom';
import { getToken } from '../services/api';
import { getUsuarioLogado, rotaInicial } from '../services/authService';

// Só deixa entrar quem está logado (e com o papel certo, se informado)
export default function RotaProtegida({ papel, children }) {
    const usuario = getUsuarioLogado();
    if (!getToken() || !usuario) return <Navigate to="/entrar" replace />;
    if (papel && usuario.papel !== papel) return <Navigate to={rotaInicial(usuario)} replace />;
    return children;
}
