import { Col, Row } from 'react-bootstrap';
import Item from '../Item/Item';

function ItemList({ productos }) {
  return (
    <Row className="g-4">
      {productos.map((producto) => (
        <Col xs={12} sm={6} lg={4} xl={3} key={producto.firestoreId || producto.id}>
          <Item {...producto} />
        </Col>
      ))}
    </Row>
  );
}

export default ItemList;
