import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaEye } from 'react-icons/fa';

function Item({ id, firestoreId, nombre, precio, stock, imagen }) {
  const destino = firestoreId || id;

  return (
    <Card className="product-card h-100">
      <div className="product-image-box">
        <Card.Img className="product-image" src={imagen} alt={nombre} />
      </div>
      <Card.Body className="d-flex flex-column px-0 pb-0">
        <Card.Title style={{ color: '#ffffff' }}>  {nombre} </Card.Title>
        <p className="product-meta">Precio: ${Number(precio).toLocaleString('es-AR')}</p>
        <p className="product-meta">Stock: {stock}</p>
        <Button
          as={Link}
          to={`/producto/${destino}`}
          variant="link"
          className="detalle-link text-start px-0 mt-auto"
        >
          <FaEye /> Ver detalle
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Item;
