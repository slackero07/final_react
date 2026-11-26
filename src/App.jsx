import { Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './componentes/layout/Layout';
import ProtectedRoute from './componentes/ProtectedRoute/ProtectedRoute';
import Carrito from './paginas/Carrito';
import Gestion from './paginas/Gestion';
import Inicio from './paginas/Inicio';
import Login from './paginas/Login';
import NoEncontrada from './paginas/NoEncontrada';
import ProductoDetalle from './paginas/ProductoDetalle';
import Productos from './paginas/Productos';
import Registro from './paginas/Registro';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route
          path="/gestion"
          element={(
            <ProtectedRoute>
              <Gestion />
            </ProtectedRoute>
          )}
        />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}

export default App;
