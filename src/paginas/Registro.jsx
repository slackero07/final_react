import { useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Registro() {
  const { registrar } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repetir, setRepetir] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');

    if (password !== repetir) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    try {
      setEnviando(true);
      await registrar(email, password);
      navigate('/gestion');
    } catch (err) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
        setError('Ese correo ya está registrado.');
      } else {
        setError('No se pudo registrar el usuario.');
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <Helmet><title>Registro | El Rincón del Reinicio</title></Helmet>
      <section className="auth-card">
        <h2>Crear cuenta</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={submit}>
          <Form.Group className="mb-3">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Repetir contraseña</Form.Label>
            <Form.Control type="password" minLength={6} value={repetir} onChange={(e) => setRepetir(e.target.value)} required />
          </Form.Group>
          <Button type="submit" variant="info" className="text-dark fw-bold" disabled={enviando}>
            {enviando ? 'Registrando...' : 'Registrarme'}
          </Button>
        </Form>
        <p className="mt-3 mb-0">¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>.</p>
      </section>
    </>
  );
}

export default Registro;
