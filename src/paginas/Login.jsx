import { useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { Helmet } from 'react-helmet';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    try {
      setEnviando(true);
      setError('');
      await login(email, password);
      navigate(location.state?.from?.pathname || '/gestion', { replace: true });
    } catch (err) {
      console.error(err);
      setError('No se pudo iniciar sesión. Revisá correo y contraseña.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <Helmet><title>Login | El Rincón del Reinicio</title></Helmet>
      <section className="auth-card">
        <h2>Iniciar sesión</h2>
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
          <Button type="submit" variant="info" className="text-dark fw-bold" disabled={enviando}>
            {enviando ? 'Ingresando...' : 'Ingresar'}
          </Button>
        </Form>
        <p className="mt-3 mb-0">¿No tenés cuenta? <Link to="/registro">Registrate</Link>.</p>
      </section>
    </>
  );
}

export default Login;
