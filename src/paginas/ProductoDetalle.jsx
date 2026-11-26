import { useEffect, useMemo, useState } from 'react';
import { Button, Spinner } from 'react-bootstrap';
import { Helmet } from 'react-helmet';
import { FaCartPlus } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { obtenerProductoPorId } from '../servicios/productosService';

const claveProducto = (producto) => producto.firestoreId || producto.id;

function ProductoDetalle() {
  const { id } = useParams();
  const { carrito, addToCart } = useCart();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const cargar = async () => {
      try {
        setCargando(true);
        setProducto(await obtenerProductoPorId(id));
      } catch (err) {
        console.error(err);
        setError('No se pudo cargar el producto.');
      } finally {
        setCargando(false);
      }
    };

    cargar();
  }, [id]);

  const stockDisponible = useMemo(() => {
    if (!producto) return 0;

    const itemCarrito = carrito.find(
      (item) => claveProducto(item) === claveProducto(producto)
    );

    return Math.max(0, Number(producto.stock) - (itemCarrito?.cantidad || 0));
  }, [producto, carrito]);

  if (cargando) return <p className="estado-mensaje"><Spinner animation="border" size="sm" /> Cargando producto...</p>;
  if (error) return <p className="estado-mensaje">Error: {error}</p>;
  if (!producto) return <p className="estado-mensaje">Producto no encontrado.</p>;

  return (
    <>
      <Helmet>
        <title>{producto.nombre} | El Rincón del Reinicio</title>
        <meta name="description" content={producto.descripcion || producto.nombre} />
      </Helmet>

      <article className="detalle-card">
        <h2>{producto.nombre}</h2>
        <div className="detalle-imagen-box">
          <img className="detalle-imagen" src={producto.imagen} alt={producto.nombre} />
        </div>
        <p className="product-meta">Precio: ${Number(producto.precio).toLocaleString('es-AR')}</p>
        <p className="product-meta">Stock disponible: {stockDisponible}</p>
        <p className="detalle-descripcion">{producto.descripcion}</p>
        <Button
          variant="info"
          className="text-dark fw-bold"
          onClick={() => addToCart(producto)}
          disabled={stockDisponible === 0}
        >
          <FaCartPlus /> {stockDisponible === 0 ? 'Sin stock' : 'Agregar al carrito'}
        </Button>
      </article>
    </>
  );
}

export default ProductoDetalle;
