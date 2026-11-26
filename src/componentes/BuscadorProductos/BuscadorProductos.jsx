import styled from 'styled-components';
import { FaSearch } from 'react-icons/fa';

const Contenedor = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  background: #181d27;
  border: 1px solid #303949;
  border-radius: 12px;
  padding: 0.7rem 0.9rem;
  margin-bottom: 1.25rem;
`;

const Entrada = styled.input`
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  color: #eef2f7;
  min-width: 0;

  &::placeholder {
    color: #8f9bad;
  }
`;

function BuscadorProductos({ valor, onChange }) {
  return (
    <Contenedor>
      <FaSearch aria-hidden="true" />
      <Entrada
        type="search"
        value={valor}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar productos por nombre o descripción..."
        aria-label="Buscar productos"
      />
    </Contenedor>
  );
}

export default BuscadorProductos;
