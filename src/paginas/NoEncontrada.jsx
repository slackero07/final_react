import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

function NoEncontrada() {
  return (
    <>
      <Helmet><title>Página no encontrada | El Rincón del Reinicio</title></Helmet>
      <section className="estado-mensaje">
        <h2>Página no encontrada</h2>
        <p>La dirección solicitada no existe.</p>
        <Link to="/">Volver al inicio</Link>
      </section>
    </>
  );
}

export default NoEncontrada;
