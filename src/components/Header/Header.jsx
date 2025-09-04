import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary w-100">
      <div className="container-fullwidth">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          MiApp
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarText" 
          aria-controls="navbarText" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarText">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link 
                className="nav-link fs-5" 
                aria-current="page" 
                to="/"
              >
                Inicio
              </Link>
            </li>
            
            {isAuthenticated && (
              <li className="nav-item">
                <Link className="nav-link fs-5" to="/dashboard">
                  Dashboard
                </Link>
              </li>
            )}
            
            <li className="nav-item">
              <a className="nav-link fs-5" href="#features">
                Características
              </a>
            </li>
          </ul>
          
          <span className="navbar-text">
            {isAuthenticated ? (
              <div className="d-flex align-items-center gap-4">
                <span className="fs-5">Hola, {user?.name}</span>
                <button 
                  onClick={handleLogout} 
                  className="btn btn-outline-danger btn-lg"
                >
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-outline-primary btn-lg">
                Iniciar sesión
              </Link>
            )}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Header;