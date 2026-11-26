import { NavLink, useNavigate } from 'react-router-dom';
import { FaSignInAlt, FaSignOutAlt, FaTools, FaUserPlus } from 'react-icons/fa';
import CartWidget from '../CartWidget/CartWidget';
import { useAuth } from '../../context/AuthContext';

function Header() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="header">
      <h1>El Rincón del Reinicio</h1>

      <nav className="nav">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'activo' : '')}>
          Inicio
        </NavLink>
        <NavLink to="/productos" className={({ isActive }) => (isActive ? 'activo' : '')}>
          Productos
        </NavLink>
        <CartWidget />

        {usuario ? (
          <>
            <NavLink to="/gestion" className={({ isActive }) => (isActive ? 'activo' : '')}>
              <FaTools /> Gestión
            </NavLink>
            <button className="nav-boton" onClick={cerrarSesion} type="button">
              <FaSignOutAlt /> Salir
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'activo' : '')}>
              <FaSignInAlt /> Login
            </NavLink>
            <NavLink to="/registro" className={({ isActive }) => (isActive ? 'activo' : '')}>
              <FaUserPlus /> Registro
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
