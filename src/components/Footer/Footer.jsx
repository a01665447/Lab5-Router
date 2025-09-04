import React from 'react';

const Footer = () => {
  return (
    <footer className="footer mt-auto py-3 bg-light">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>MiApp</h5>
            <p>Web para contratar los servicios de un marveliano.</p>
          </div>
          <div className="col-md-3">
            <h5>Enlaces</h5>
            <ul className="list-unstyled">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#acerca">Acerca de</a></li>
              <li><a href="#servicios">Servicios</a></li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5>Contacto</h5>
            <ul className="list-unstyled">
              <li>Email: marveliano@.com</li>
              <li>Teléfono: +52 123 456 789</li>
            </ul>
          </div>
        </div>
        <hr />
        <div className="text-center">
          <p>&copy; 2025 MiApp. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;