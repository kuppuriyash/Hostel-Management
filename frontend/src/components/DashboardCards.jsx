import { Card, Row, Col } from "react-bootstrap";
import { FiUsers, FiCheckCircle, FiClock, FiDollarSign } from "react-icons/fi";

function StatCard({ title, value, icon, color }) {
  return (
    <Card className="shadow-sm border-0 rounded-3 h-100">
      <Card.Body className="d-flex align-items-start gap-3">
        <div className={`icon-box bg-${color} text-white rounded-3 p-3`}>{icon}</div>
        <div>
          <Card.Title className="mb-1 fs-6 text-uppercase text-secondary">
            {title}
          </Card.Title>
          <Card.Text className="mb-0 fs-4 fw-semibold">{value}</Card.Text>
        </div>
      </Card.Body>
    </Card>
  );
}

export default function DashboardCards({ users }) {
  const totalUsers = users.length;
  const paidUsers = users.filter((u) => u.paymentStatus === "PAID").length;
  const unpaidUsers = users.filter((u) => u.paymentStatus === "UNPAID").length;
  const collected = users
    .filter((u) => u.paymentStatus === "PAID")
    .reduce((sum, u) => sum + (u.amountToPay || 0), 0);

  return (
    <Row className="g-3">
      <Col md={6} xl={3}>
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={<FiUsers size={22} />}
          color="primary"
        />
      </Col>
      <Col md={6} xl={3}>
        <StatCard
          title="Paid Users"
          value={paidUsers}
          icon={<FiCheckCircle size={22} />}
          color="success"
        />
      </Col>
      <Col md={6} xl={3}>
        <StatCard
          title="Pending Users"
          value={unpaidUsers}
          icon={<FiClock size={22} />}
          color="warning"
        />
      </Col>
      <Col md={6} xl={3}>
        <StatCard
          title="Total Collected"
          value={`$${collected.toFixed(2)}`}
          icon={<FiDollarSign size={22} />}
          color="info"
        />
      </Col>
    </Row>
  );
}
