import { Navbar, Container } from "react-bootstrap";
import { FiColumns } from "react-icons/fi";

export default function TopNavbar({ onToggleSidebar }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container fluid>
        <div className="d-flex align-items-center">
          <button
            className="btn btn-outline-light btn-sm me-2 d-lg-none"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
          >
            <FiColumns />
          </button>
          <Navbar.Brand className="fw-bold mb-0">Hostel Dashboard</Navbar.Brand>
        </div>

        <div className="d-none d-lg-flex align-items-center">
          <span className="text-muted">Admin Panel</span>
        </div>
      </Container>
    </Navbar>
  );
}
