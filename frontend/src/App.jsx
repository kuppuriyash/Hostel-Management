import { useEffect, useState } from "react";
import { Container, Row, Col, Alert, Spinner } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import TopNavbar from "./components/TopNavbar";
import Sidebar from "./components/Sidebar";
import DashboardCards from "./components/DashboardCards";
import UserTable from "./components/UserTable";
import AddUserForm from "./components/AddUserForm";

import { fetchUsers, createUser, deleteUser, updatePaymentStatus } from "./api/users";

export default function App() {
  const [users, setUsers] = useState([]);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const refreshUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchUsers();
      setUsers(response.data);
    } catch {
      setError("Unable to load users. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUsers();
  }, []);

  const handleCreate = async (user) => {
    try {
      await createUser(user);
      await refreshUsers();
      setActiveSection("dashboard");
    } catch {
      setError("Failed to add user. Please try again.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch {
      setError("Failed to delete user. Please try again.");
    }
  };

  const handleTogglePayment = async (user) => {
    const nextStatus = user.paymentStatus === "PAID" ? "UNPAID" : "PAID";
    try {
      const response = await updatePaymentStatus(user.id, nextStatus);
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? response.data : u))
      );
    } catch {
      setError("Failed to update payment status. Please try again.");
    }
  };

  const sectionContent = (() => {
    if (loading) {
      return (
        <div className="text-center py-5">
          <Spinner animation="border" role="status" />
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="danger" onClose={() => setError(null)} dismissible>
          {error}
        </Alert>
      );
    }

    switch (activeSection) {
      case "users":
        return (
          <UserTable
            users={users}
            onDelete={handleDelete}
            onTogglePayment={handleTogglePayment}
          />
        );
      case "create":
        return <AddUserForm onCreate={handleCreate} />;
      case "payments":
        return (
          <div>
            <h4 className="mb-3">Payment Status Overview</h4>
            <UserTable
              users={users}
              onDelete={handleDelete}
              onTogglePayment={handleTogglePayment}
            />
          </div>
        );
      case "dashboard":
      default:
        return <DashboardCards users={users} />;
    }
  })();

  return (
    <div className="app-shell">
      <TopNavbar onToggleSidebar={() => setSidebarOpen((open) => !open)} />
      <div className="app-body">
        <aside className={`app-sidebar ${sidebarOpen ? "open" : ""}`}>
          <Sidebar
            activeSection={activeSection}
            onSelect={(section) => {
              setActiveSection(section);
              setSidebarOpen(false);
            }}
          />
        </aside>
        <main className="app-main px-4 py-4">
          <Container fluid>
            <Row>
              <Col>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h2 className="mb-0 text-primary">Hostel Dashboard</h2>
                  <div className="text-muted small">
                    Manage users, payments and statistics
                  </div>
                </div>
              </Col>
            </Row>

            <Row>
              <Col lg={12}>{sectionContent}</Col>
            </Row>
          </Container>
        </main>
      </div>
    </div>
  );
}
