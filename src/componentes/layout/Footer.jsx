const integrantes = [
  { nombre: 'Alejo', rol: 'Frontend Developer' },
  { nombre: 'Valentina', rol: 'Diseñadora UX/UI' },
  { nombre: 'Carlitox', rol: 'Backend Developer' }
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <section className="footer-empresa">
          <h2>El Rincón del Reinicio</h2>
          <p>E-commerce de tecnología desarrollado como entrega final del curso React JS.</p>
          <p>Buenos Aires, Argentina</p>
        </section>

        <section aria-labelledby="equipo-titulo">
          <h2 id="equipo-titulo" className="seccion-titulo">Nuestro equipo</h2>
          <div className="equipo-grid">
            {integrantes.map((persona) => (
              <article className="persona-card" key={persona.nombre}>
                <h3>{persona.nombre}</h3>
                <p>{persona.rol}</p>
              </article>
            ))}
          </div>
        </section>

        <p className="footer-copy">© 2026 - El Rincón del Reinicio</p>
      </div>
    </footer>
  );
}

export default Footer;
