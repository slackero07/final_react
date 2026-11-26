import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import ItemListContainer from '../componentes/ItemListContainer/ItemListContainer';

function Inicio() {
  return (
    <>
      <Helmet>
        <title>El Rincón del Reinicio | Tecnología para todos</title>
        <meta
          name="description"
          content="E-commerce de tecnología con notebooks, monitores, periféricos y tablets."
        />
      </Helmet>

      <section className="hero-inicio">
        <h2>Tecnología para todos</h2>
        <p>
          Explorá nuestro catálogo de notebooks, monitores, periféricos y tablets.
          Productos gestionados con Firebase y carrito global con Context API.
        </p>
        <div className="hero-acciones">
          <Link className="boton-link" to="/productos">Ver todos los productos</Link>
        </div>
      </section>

      <ItemListContainer
        titulo="Productos destacados"
        limite={3}
        mostrarBusqueda={false}
      />
    </>
  );
}

export default Inicio;
