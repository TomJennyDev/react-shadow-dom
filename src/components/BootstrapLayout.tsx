import 'bootstrap/dist/css/bootstrap.min.css';
import './BootstrapLayout.css';

export const BootstrapHeader = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <i className="bi bi-bootstrap-fill me-2"></i>
          Bootstrap Header
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Features
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                About
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export const BootstrapSidebar = () => {
  return (
    <div className="sidebar bg-dark text-white p-3">
      <h5 className="mb-4">
        <i className="bi bi-speedometer2 me-2"></i>
        Navigation
      </h5>
      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <a className="nav-link text-white active" href="#">
            <i className="bi bi-house-door me-2"></i>
            Dashboard
          </a>
        </li>
        <li className="nav-item mb-2">
          <a className="nav-link text-white-50" href="#">
            <i className="bi bi-grid me-2"></i>
            Components
          </a>
        </li>
        <li className="nav-item mb-2">
          <a className="nav-link text-white-50" href="#">
            <i className="bi bi-people me-2"></i>
            Users
          </a>
        </li>
        <li className="nav-item mb-2">
          <a className="nav-link text-white-50" href="#">
            <i className="bi bi-gear me-2"></i>
            Settings
          </a>
        </li>
      </ul>
      
      <hr className="text-white-50" />
    <div className="text-7xl">ấdadsasda</div>
      <div className="mt-4">
        <h6 className="text-white-50">Bootstrap Section</h6>
        <p className="small text-white-50">
          This sidebar uses Bootstrap CSS and won't be affected by Tailwind or Mantine.
        </p>
      </div>
    </div>
  );
};
