import { Nav } from "react-bootstrap";
import { FiHome, FiUserPlus, FiUsers, FiDollarSign } from "react-icons/fi";

export default function Sidebar({ activeSection, onSelect }) {
  return (
    <div className="sidebar bg-white border-end shadow-sm">
      <div className="sidebar-brand px-3 py-4">
        <h5 className="mb-0">Hostel Admin</h5>
        <small className="text-muted">Manage users & payments</small>
      </div>
      <Nav className="flex-column px-2">
        <Nav.Link
          className={`d-flex align-items-center gap-2 px-3 py-2 rounded ${
            activeSection === "dashboard" ? "active" : ""
          }`}
          onClick={() => onSelect("dashboard")}
        >
          <FiHome />
          Dashboard
        </Nav.Link>
        <Nav.Link
          className={`d-flex align-items-center gap-2 px-3 py-2 rounded ${
            activeSection === "users" ? "active" : ""
          }`}
          onClick={() => onSelect("users")}
        >
          <FiUsers />
          Users
        </Nav.Link>
        <Nav.Link
          className={`d-flex align-items-center gap-2 px-3 py-2 rounded ${
            activeSection === "create" ? "active" : ""
          }`}
          onClick={() => onSelect("create")}
        >
          <FiUserPlus />
          Add User
        </Nav.Link>
        <Nav.Link
          className={`d-flex align-items-center gap-2 px-3 py-2 rounded ${
            activeSection === "payments" ? "active" : ""
          }`}
          onClick={() => onSelect("payments")}
        >
          <FiDollarSign />
          Payment Status
        </Nav.Link>
      </Nav>
    </div>
  );
}
