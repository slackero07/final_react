import { Helmet } from 'react-helmet';
import { FaTrash, FaTrashAlt } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

function Carrito() {
  const { carrito, removeFromCart, clearCart, precioTotal } = useCart();

  return (
    <>
      <Helmet><title>Carrito | El Rincón del Reinicio</title></Helmet>

      {carrito.length === 0 ? (
        <h2 className="estado-mensaje">El carrito está vacío</h2>
      ) : (
        <section>
          <h2 className="seccion-titulo">Carrito de Compras</h2>
          <div className="carrito-lista">
            {carrito.map((item) => (
              <article className="carrito-item" key={item.firestoreId || item.id}>
                <div className="carrito-img-box">
                  <img className="carrito-img" src={item.imagen} alt={item.nombre} />
                </div>
                <div>
                  <h3>{item.nombre}</h3>
                  <p>Precio: ${Number(item.precio).toLocaleString('es-AR')}</p>
                  <p>Cantidad: {item.cantidad}</p>
                  <p>Subtotal: ${(item.precio * item.cantidad).toLocaleString('es-AR')}</p>
                </div>
                <div className="carrito-acciones">
                  <button className="btn-peligro" onClick={() => removeFromCart(item.firestoreId || item.id)}>
                    <FaTrash /> Quitar
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="carrito-resumen">
            <strong>Total: ${precioTotal.toLocaleString('es-AR')}</strong>
            <button className="btn-secundario" onClick={clearCart}><FaTrashAlt /> Vaciar carrito</button>
          </div>
        </section>
      )}
    </>
  );
}

export default Carrito;
