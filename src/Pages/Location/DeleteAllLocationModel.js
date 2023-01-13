import { Button, Modal } from "react-bootstrap";

export const DeleteAllLocationModel=(props)=>{
    return (
      <Modal
        className="delete-location"
        show={props?.ShowMultipleDeleteModal}
        onHide={props?.handleMultipleDeleteModalClose}
      >
        <Modal.Header closeButton>
          {" "}
          <Modal.Title>Delete Location</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {" "}
          Are you sure you want to delete all selected Location?
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant=""
            className="btn-null"
            onClick={props?.handleMultipleDeleteModalClose}
          >
            {" "}
            Cancel
          </Button>
          <Button
            variant=""
            className="delete"
            onClick={props?.handleMultipleLocationDelete}
          >
            {" "}
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    );
}