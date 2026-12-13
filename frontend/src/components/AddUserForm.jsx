import { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";

const initialForm = {
  name: "",
  roomNumber: "",
  amountToPay: "",
  paymentStatus: "UNPAID",
};

export default function AddUserForm({ onCreate }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.roomNumber.trim()) newErrors.roomNumber = "Room number is required";
    if (!form.amountToPay || Number(form.amountToPay) < 0) {
      newErrors.amountToPay = "Enter a valid amount";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();

    if (!validate()) return;

    onCreate({
      name: form.name.trim(),
      roomNumber: form.roomNumber.trim(),
      amountToPay: Number(form.amountToPay),
      paymentStatus: form.paymentStatus,
    });

    setForm(initialForm);
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Card className="shadow-sm border-0 rounded-3">
      <Card.Body>
        <Card.Title className="mb-3">Add New Hostel User</Card.Title>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>Name</Form.Label>
            <Form.Control
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              isInvalid={!!errors.name}
              placeholder="Enter full name"
            />
            <Form.Control.Feedback type="invalid">
              {errors.name}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="roomNumber">
            <Form.Label>Room Number</Form.Label>
            <Form.Control
              value={form.roomNumber}
              onChange={(e) => updateField("roomNumber", e.target.value)}
              isInvalid={!!errors.roomNumber}
              placeholder="e.g. A101"
            />
            <Form.Control.Feedback type="invalid">
              {errors.roomNumber}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="amountToPay">
            <Form.Label>Amount to Pay</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              min="0"
              value={form.amountToPay}
              onChange={(e) => updateField("amountToPay", e.target.value)}
              isInvalid={!!errors.amountToPay}
              placeholder="e.g. 2500"
            />
            <Form.Control.Feedback type="invalid">
              {errors.amountToPay}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-4" controlId="paymentStatus">
            <Form.Label>Payment Status</Form.Label>
            <Form.Select
              value={form.paymentStatus}
              onChange={(e) => updateField("paymentStatus", e.target.value)}
            >
              <option value="UNPAID">Pending</option>
              <option value="PAID">Paid</option>
            </Form.Select>
          </Form.Group>

          <Button type="submit" className="w-100" variant="primary">
            Add User
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
