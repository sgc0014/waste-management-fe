import { Button, Modal } from "react-bootstrap";

export const DeleteZonesModal = ({
  showDeleteModal,
  handleDeleteModalClose,
  handleDeleteZoneFromModal,
}) => {
  return (
    <div className="table-models">
      <Modal
        className="delete-location"
        show={showDeleteModal}
        onHide={handleDeleteModalClose}
      >
        <Modal.Header closeButton>
          <Modal.Title>Delete Zone</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this zone?</Modal.Body>
        <Modal.Footer>
          <Button
            variant=""
            className="btn-null"
            onClick={handleDeleteModalClose}
          >
            Cancel
          </Button>

          <Button
            variant=""
            className="delete"
            onClick={handleDeleteZoneFromModal}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};