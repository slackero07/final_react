import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="contenido-principal">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
