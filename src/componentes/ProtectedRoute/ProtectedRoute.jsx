import { Navigate, useLocation } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';

function ProtectedRoute({ children }) {
  const { usuario, cargandoAuth } = useAuth();
  const location = useLocation();

  if (cargandoAuth) {
    return (
      <div className="estado-mensaje">
        <Spinner animation="border" size="sm" /> Verificando sesión...
      </div>
    );
  }

  if (!usuario) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
