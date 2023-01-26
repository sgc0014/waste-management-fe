import { Button, Modal } from "react-bootstrap";

export const SingleDeleteZoneModal = ({
  showDeleteModal,
  handleDeleteModalClose,
  deleteLocationTypeGroup,
}) => {
  return (
    <Modal
      className="delete-location"
      show={showDeleteModal}
      onHide={handleDeleteModalClose}
    >
      <Modal.Header closeButton>
        <Modal.Title>Delete Zone Group</Modal.Title>
      </Modal.Header>
      <Modal.Body>Are you sure you want to delete this Zone Group?</Modal.Body>
      <Modal.Footer>
        <Button
          variant=""
          className="btn-null"
          onClick={handleDeleteModalClose}
        >
          Cancel
        </Button>

        <Button variant="" className="delete" onClick={deleteLocationTypeGroup}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
