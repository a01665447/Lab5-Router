import React from 'react';
import { useAuth } from '../../hooks/useAuth';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="page-container w-100">
      <div className="dashboard-container w-100">
        <div className="container-fullwidth">
          {/* Welcome Section */}
          <div className="row mb-5">
            <div className="col-12">
              <div className="card border-0 shadow">
                <div className="card-body p-5">
                  <h1 className="display-4 fw-bold text-primary mb-3">Dashboard</h1>
                  <div className="alert alert-info border-0">
                    <h4 className="alert-heading fs-3">¡Bienvenido, {user?.name}!</h4>
                    <p className="mb-0 fs-5">Esta es tu área personal donde puedes gestionar todas tus actividades y proyectos.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="row mb-5 g-4">
            <div className="col-xl-4 col-md-6">
              <div className="card dashboard-card text-center border-0 shadow h-100">
                <div className="card-body p-5">
                  <div className="text-primary mb-4">
                    <i className="bi bi-folder2-open display-2"></i>
                  </div>
                  <h3 className="h3 card-title">Proyectos Activos</h3>
                  <p className="stat-number text-primary">5</p>
                  <p className="card-text fs-5">Proyectos en curso</p>
                </div>
              </div>
            </div>
            
            <div className="col-xl-4 col-md-6">
              <div className="card dashboard-card text-center border-0 shadow h-100">
                <div className="card-body p-5">
                  <div className="text-warning mb-4">
                    <i className="bi bi-list-task display-2"></i>
                  </div>
                  <h3 className="h3 card-title">Tareas Pendientes</h3>
                  <p className="stat-number text-warning">12</p>
                  <p className="card-text fs-5">Por completar</p>
                </div>
              </div>
            </div>
            
            <div className="col-xl-4 col-md-6">
              <div className="card dashboard-card text-center border-0 shadow h-100">
                <div className="card-body p-5">
                  <div className="text-success mb-4">
                    <i className="bi bi-chat-dots display-2"></i>
                  </div>
                  <h3 className="h3 card-title">Mensajes</h3>
                  <p className="stat-number text-success">3</p>
                  <p className="card-text fs-5">Sin leer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="row">
            <div className="col-12">
              <div className="card border-0 shadow">
                <div className="card-body p-5">
                  <h3 className="h2 fw-bold mb-4">Actividad Reciente</h3>
                  <div className="list-group list-group-flush">
                    <div className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 py-3">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-check-circle-fill text-success me-3 fs-4"></i>
                        <span className="fs-5">Completaste la tarea "Diseño de interfaz"</span>
                      </div>
                      <small className="text-muted fs-6">Hace 2 horas</small>
                    </div>
                    <div className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 py-3">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-plus-circle-fill text-primary me-3 fs-4"></i>
                        <span className="fs-5">Agregaste un nuevo proyecto "Marketing Q4"</span>
                      </div>
                      <small className="text-muted fs-6">Ayer</small>
                    </div>
                    <div className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 py-3">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-chat-fill text-info me-3 fs-4"></i>
                        <span className="fs-5">Recibiste un mensaje de María González</span>
                      </div>
                      <small className="text-muted fs-6">Hace 3 días</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;