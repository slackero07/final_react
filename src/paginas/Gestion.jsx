import { useEffect, useState } from 'react';
import { Alert, Button, Card, Col, Form, Modal, Row, Spinner, Table } from 'react-bootstrap';
import { Helmet } from 'react-helmet';
import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  obtenerProductos
} from '../servicios/productosService';

const FORM_VACIO = {
  nombre: '',
  precio: '',
  stock: '',
  imagen: '',
  descripcion: ''
};

function Gestion() {
  const { usuario } = useAuth();
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState(FORM_VACIO);
  const [productoAEditar, setProductoAEditar] = useState(null);
  const [productoAEliminar, setProductoAEliminar] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');
  const [mensaje, setMensaje] = useState('');

  const cargar = async () => {
    try {
      setCargando(true);
      setError('');
      setProductos(await obtenerProductos());
    } catch (err) {
      console.error(err);
      setError('No se pudo cargar el catálogo.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  useEffect(() => {
    if (productoAEditar) {
      setForm({
        nombre: productoAEditar.nombre || '',
        precio: String(productoAEditar.precio ?? ''),
        stock: String(productoAEditar.stock ?? ''),
        imagen: productoAEditar.imagen || '',
        descripcion: productoAEditar.descripcion || ''
      });
    } else {
      setForm(FORM_VACIO);
    }
  }, [productoAEditar]);

  const cambiar = (event) => {
    const { name, value } = event.target;
    setForm((actual) => ({ ...actual, [name]: value }));
  };

  const validar = () => {
    if (!form.nombre.trim()) return 'El nombre es obligatorio.';
    if (Number(form.precio) <= 0) return 'El precio debe ser mayor que cero.';
    if (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
      return 'El stock debe ser un número entero igual o mayor que cero.';
    }
    if (!form.imagen.trim()) return 'La imagen es obligatoria.';
    if (!form.descripcion.trim()) return 'La descripción es obligatoria.';
    return '';
  };

  const guardar = async (event) => {
    event.preventDefault();
    setError('');
    setMensaje('');

    const validacion = validar();
    if (validacion) {
      setError(validacion);
      return;
    }

    const datos = {
      nombre: form.nombre.trim(),
      precio: Number(form.precio),
      stock: Number(form.stock),
      imagen: form.imagen.trim(),
      descripcion: form.descripcion.trim()
    };

    try {
      setGuardando(true);
      if (productoAEditar) {
        await actualizarProducto(productoAEditar.firestoreId, datos);
        setMensaje('Producto actualizado correctamente.');
      } else {
        await crearProducto(datos);
        setMensaje('Producto agregado correctamente.');
      }
      setProductoAEditar(null);
      setForm(FORM_VACIO);
      await cargar();
    } catch (err) {
      console.error(err);
      setError('No se pudo guardar el producto.');
    } finally {
      setGuardando(false);
    }
  };

  const confirmarEliminar = async () => {
    if (!productoAEliminar) return;

    try {
      setGuardando(true);
      await eliminarProducto(productoAEliminar.firestoreId);
      setProductoAEliminar(null);
      setMensaje('Producto eliminado correctamente.');
      await cargar();
    } catch (err) {
      console.error(err);
      setError('No se pudo eliminar el producto.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Gestión | El Rincón del Reinicio</title>
        <meta name="description" content="Panel privado de administración de productos." />
      </Helmet>

      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <h2 className="seccion-titulo mb-1">Gestión de productos</h2>
          <p className="text-secondary-app mb-0">Usuario: {usuario?.email}</p>
        </div>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}
      {mensaje && <Alert variant="success">{mensaje}</Alert>}

      <Row className="g-4">
        <Col xs={12} lg={5}>
          <Card className="gestion-card">
            <Card.Body>
              <h3>{productoAEditar ? 'Editar producto' : 'Agregar producto'}</h3>
              <Form onSubmit={guardar}>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control name="nombre" value={form.nombre} onChange={cambiar} required />
                </Form.Group>
                <Row>
                  <Col sm={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Precio</Form.Label>
                      <Form.Control name="precio" type="number" min="1" value={form.precio} onChange={cambiar} required />
                    </Form.Group>
                  </Col>
                  <Col sm={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Stock</Form.Label>
                      <Form.Control name="stock" type="number" min="0" step="1" value={form.stock} onChange={cambiar} required />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Imagen</Form.Label>
                  <Form.Control name="imagen" value={form.imagen} onChange={cambiar} placeholder="/images/producto.jpg" required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Descripción</Form.Label>
                  <Form.Control as="textarea" rows={4} name="descripcion" value={form.descripcion} onChange={cambiar} required />
                </Form.Group>
                <div className="d-flex gap-2 flex-wrap">
                  <Button type="submit" variant="info" className="text-dark fw-bold" disabled={guardando}>
                    {guardando ? <Spinner size="sm" /> : <FaPlus />} {productoAEditar ? 'Guardar cambios' : 'Agregar producto'}
                  </Button>
                  {productoAEditar && (
                    <Button type="button" variant="secondary" onClick={() => setProductoAEditar(null)}>
                      Cancelar
                    </Button>
                  )}
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} lg={7}>
          <Card className="gestion-card">
            <Card.Body>
              <h3>Catálogo actual</h3>
              {cargando ? (
                <div className="estado-mensaje"><Spinner animation="border" /> Cargando...</div>
              ) : (
                <div className="table-responsive">
                  <Table hover variant="dark" className="align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Producto</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productos.map((producto) => (
                        <tr key={producto.firestoreId}>
                          <td>{producto.nombre}</td>
                          <td>${Number(producto.precio).toLocaleString('es-AR')}</td>
                          <td>{producto.stock}</td>
                          <td>
                            <div className="d-flex gap-2">
                              <Button size="sm" variant="outline-info" onClick={() => setProductoAEditar(producto)} title="Editar">
                                <FaEdit />
                              </Button>
                              <Button size="sm" variant="outline-danger" onClick={() => setProductoAEliminar(producto)} title="Eliminar">
                                <FaTrash />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={Boolean(productoAEliminar)} onHide={() => setProductoAEliminar(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Seguro que querés eliminar <strong>{productoAEliminar?.nombre}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setProductoAEliminar(null)}>Cancelar</Button>
          <Button variant="danger" onClick={confirmarEliminar} disabled={guardando}>
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Gestion;
