import { Table, Button, Badge } from "react-bootstrap";
import { FiTrash2, FiRefreshCcw } from "react-icons/fi";

function StatusBadge({ status }) {
  const isPaid = status === "PAID";
  return (
    <Badge bg={isPaid ? "success" : "warning"} className="text-uppercase">
      {isPaid ? "Paid Successfully" : "Pending"}
    </Badge>
  );
}

export default function UserTable({ users, onDelete, onTogglePayment }) {
  return (
    <div className="table-responsive shadow-sm rounded-3 bg-white p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Hostel Users</h5>
        <small className="text-muted">Click status button to toggle</small>
      </div>
      <Table hover borderless responsive className="mb-0">
        <thead className="text-muted small text-uppercase">
          <tr>
            <th>Name</th>
            <th>Room</th>
            <th>Amount</th>
            <th>Status</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="align-middle">
              <td>{user.name}</td>
              <td>{user.roomNumber}</td>
              <td>${user.amountToPay?.toFixed(2)}</td>
              <td>
                <Button
                  size="sm"
                  variant={user.paymentStatus === "PAID" ? "success" : "warning"}
                  className="text-nowrap"
                  onClick={() => onTogglePayment(user)}
                >
                  <StatusBadge status={user.paymentStatus} />
                </Button>
              </td>
              <td className="text-end">
                <Button
                  size="sm"
                  variant="outline-danger"
                  onClick={() => onDelete(user.id)}
                  title="Delete user"
                >
                  <FiTrash2 />
                </Button>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center py-4 text-muted">
                No users yet. Add a user on the left.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
}
