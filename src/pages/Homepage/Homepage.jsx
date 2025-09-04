import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Homepage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="page-container w-100">
      {/* Hero Section - Ocupa todo el ancho */}
      <section className="hero-section full-width-section">
        <div className="container-fullwidth">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-8 text-center">
              <h1 className="display-3 fw-bold mb-4">Bienvenido a MiApp</h1>
              <p className="lead mb-5 fs-4">La mejor solución para gestionar tus proyectos y tareas diarias sin interrumpir los comics.</p>
              {!isAuthenticated ? (
                <Link to="/login" className="btn btn-light btn-lg px-5 py-3 fs-5">
                  Comenzar ahora
                </Link>
              ) : (
                <Link to="/dashboard" className="btn btn-outline-light btn-lg px-5 py-3 fs-5">
                  Ir al Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section w-100">
        <div className="container-fullwidth">
          <div className="row mb-5">
            <div className="col text-center">
              <h2 className="display-4 fw-bold text-dark mb-3">Características Principales</h2>
              <p className="lead text-muted fs-4">Descubre todo lo que nuestra plataforma puede hacer por ti</p>
            </div>
          </div>
          
          <div className="row g-5">
            <div className="col-md-4">
              <div className="card feature-card h-100 border-0 shadow">
                <div className="card-body text-center p-5">
                  <div className="feature-icon mb-4">
                    <i className="bi bi-kanban display-3 text-primary"></i>
                  </div>
                  <h3 className="h3 card-title mb-3">Gestión de Proyectos</h3>
                  <p className="card-text fs-5">Organiza y gestiona todos tus proyectos en un solo lugar con nuestra interfaz intuitiva.</p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card feature-card h-100 border-0 shadow">
                <div className="card-body text-center p-5">
                  <div className="feature-icon mb-4">
                    <i className="bi bi-check-circle display-3 text-success"></i>
                  </div>
                  <h3 className="h3 card-title mb-3">Tareas y Recordatorios</h3>
                  <p className="card-text fs-5">No vuelvas a olvidar una tarea por leer comics</p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card feature-card h-100 border-0 shadow">
                <div className="card-body text-center p-5">
                  <div className="feature-icon mb-4">
                    <i className="bi bi-people display-3 text-info"></i>
                  </div>
                  <h3 className="h3 card-title mb-3">Colabora con los marveliano</h3>
                  <p className="card-text fs-5">Trabaja junto con los marvelianos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-5 bg-light w-100">
        <div className="container-fullwidth">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 className="display-4 fw-bold mb-4">Comienza </h2>
              <p className="lead mb-4 fs-4">Diviertete como un marveliano el día de hoy</p>
              {!isAuthenticated ? (
                <Link to="/login" className="btn btn-primary btn-lg px-5 py-3 fs-5">
                  Crear una cuenta
                </Link>
              ) : (
                <Link to="/dashboard" className="btn btn-outline-primary btn-lg px-5 py-3 fs-5">
                  Mi dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;