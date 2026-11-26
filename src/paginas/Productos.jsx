import { Helmet } from 'react-helmet';
import ItemListContainer from '../componentes/ItemListContainer/ItemListContainer';

function Productos() {
  return (
    <>
      <Helmet>
        <title>Productos | El Rincón del Reinicio</title>
        <meta
          name="description"
          content="Catálogo de productos tecnológicos de El Rincón del Reinicio."
        />
      </Helmet>
      <ItemListContainer />
    </>
  );
}

export default Productos;
