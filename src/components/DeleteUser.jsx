import { useState } from "react";
import { useAuth } from "./context/AuthContext";
import { deleteUser, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { Alert, Button, Form, Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function DeleteAccount() {
  const navigate = useNavigate();

  const { currentUser } = useAuth();

  const [showModal, setShowModal] = useState(false); // لإظهار نافذة إدخال الباسورد
  const [password, setPassword] = useState(""); // الباسورد لإعادة التحقق
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // فتح Modal
  const handleShow = () => setShowModal(true);
  const handleClose = () => {
    setShowModal(false);
    setPassword("");
    setError("");
  };

  // حذف الحساب
  const handleDelete = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      // Re-authenticate
      const credential = EmailAuthProvider.credential(currentUser.email, password);
      await reauthenticateWithCredential(currentUser, credential);

      // Delete account
      await deleteUser(currentUser);
      setSuccess("Account deleted successfully.");
      setShowModal(false);
      navigate("/signup");
      // هنا ممكن تعمل redirect للصفحة الرئيسية أو Login
    } catch (err) {
      if (err.code === "auth/wrong-password") {
        setError("Incorrect password. Please try again.");
      } else if (err.code === "auth/requires-recent-login") {
        setError("Please log in again to confirm your identity.");
      } else {
        setError("Failed to delete account.");
      }
    }

    setLoading(false);
  };

  return (
    <>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Button variant="danger" onClick={handleShow}>
        Delete My Account
      </Button>

      {/* Modal لإدخال الباسورد */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete Account</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Enter your password to confirm</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
              />
            </Form.Group>
            {error && <Alert variant="danger">{error}</Alert>}
            <Button
              variant="danger"
              onClick={handleDelete}
              disabled={loading || !password}
              className="w-100"
            >
              {loading ? "Deleting..." : "Delete Account"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}
