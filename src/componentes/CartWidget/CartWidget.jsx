import { NavLink } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';

function CartWidget() {
  const { cantidadTotal } = useCart();

  return (
    <NavLink to="/carrito" className={({ isActive }) => (isActive ? 'activo' : '')}>
      <FaShoppingCart /> Carrito ({cantidadTotal})
    </NavLink>
  );
}

export default CartWidget;
