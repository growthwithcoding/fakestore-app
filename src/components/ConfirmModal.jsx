// FakeStore Bootstrap
// #growthwithcoding
// file: src/components/ConfirmModal.jsx
// purpose: quick overview + landmarks for future-you
// style: concise, no fluff; readable on a glance
// safe: remove/trim freely if you prefer

// @note: imports kept tidy at top
import { Modal, Button } from 'react-bootstrap'

// @note: component shell
const ConfirmModal = ({
  show,
  title = "Are you sure?",
  body = "This action cannot be undone.",
  confirmText = "Confirm",
  confirmVariant = "danger",
  onCancel,
  onConfirm
}) => (
  <Modal show={show} onHide={onCancel} centered>
    <Modal.Header closeButton>
      <Modal.Title>{title}</Modal.Title>
    </Modal.Header>
    <Modal.Body>{body}</Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={onCancel}>Cancel</Button>
      <Button variant={confirmVariant} onClick={onConfirm}>{confirmText}</Button>
    </Modal.Footer>
  </Modal>
)

export default ConfirmModal