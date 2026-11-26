import { useEffect, useMemo, useState } from 'react';
import { Alert, Pagination, Spinner } from 'react-bootstrap';
import ItemList from '../ItemList/ItemList';
import BuscadorProductos from '../BuscadorProductos/BuscadorProductos';
import { obtenerProductos } from '../../servicios/productosService';

function ItemListContainer({
  titulo = 'Productos',
  limite,
  mostrarBusqueda = true,
  porPagina = 8
}) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [pagina, setPagina] = useState(1);

  useEffect(() => {
    const cargar = async () => {
      try {
        setCargando(true);
        const datos = await obtenerProductos();
        setProductos(datos);
      } catch (err) {
        console.error(err);
        setError('No se pudieron cargar los productos desde Firestore.');
      } finally {
        setCargando(false);
      }
    };

    cargar();
  }, []);

  const filtrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    if (!texto) return productos;

    return productos.filter((producto) =>
      `${producto.nombre} ${producto.descripcion || ''}`.toLowerCase().includes(texto)
    );
  }, [productos, busqueda]);

  const productosBase = limite ? filtrados.slice(0, limite) : filtrados;
  const totalPaginas = limite ? 1 : Math.max(1, Math.ceil(productosBase.length / porPagina));
  const inicio = (pagina - 1) * porPagina;
  const visibles = limite
    ? productosBase
    : productosBase.slice(inicio, inicio + porPagina);

  const cambiarBusqueda = (valor) => {
    setBusqueda(valor);
    setPagina(1);
  };

  if (cargando) {
    return <p className="estado-mensaje"><Spinner animation="border" size="sm" /> Cargando productos...</p>;
  }

  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <section>
      <h2 className="seccion-titulo">{titulo}</h2>

      {mostrarBusqueda && (
        <BuscadorProductos valor={busqueda} onChange={cambiarBusqueda} />
      )}

      {visibles.length ? (
        <ItemList productos={visibles} />
      ) : (
        <p className="estado-mensaje">No se encontraron productos.</p>
      )}

      {!limite && totalPaginas > 1 && (
        <Pagination className="justify-content-center mt-4">
          <Pagination.Prev
            disabled={pagina === 1}
            onClick={() => setPagina((actual) => Math.max(1, actual - 1))}
          />
          {Array.from({ length: totalPaginas }, (_, indice) => indice + 1).map((numero) => (
            <Pagination.Item
              key={numero}
              active={numero === pagina}
              onClick={() => setPagina(numero)}
            >
              {numero}
            </Pagination.Item>
          ))}
          <Pagination.Next
            disabled={pagina === totalPaginas}
            onClick={() => setPagina((actual) => Math.min(totalPaginas, actual + 1))}
          />
        </Pagination>
      )}
    </section>
  );
}

export default ItemListContainer;
