import { Button, Modal } from "react-bootstrap";

export const MultipleDeleteZoneModal = ({
  ShowMultipleDeleteModal,
  handleMultipleDeleteModalClose,
  handleMultipleZoneGroupDelete,
}) => {
  return (
    <Modal
      className="delete-location"
      show={ShowMultipleDeleteModal}
      onHide={handleMultipleDeleteModalClose}
    >
      <Modal.Header closeButton>
        <Modal.Title>Delete Zone Group</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Are you sure you want to delete all selected Zone Groups?
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant=""
          className="btn-null"
          onClick={handleMultipleDeleteModalClose}
        >
          Cancel
        </Button>

        <Button
          variant=""
          className="delete"
          onClick={handleMultipleZoneGroupDelete}
        >
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
