import { Button, Modal } from "react-bootstrap";
import { translate } from "../../helpers/common";

export default function DeleteAllLocationModel(props) {
  return (
    <Modal
      className="delete-location"
      show={props?.ShowMultipleDeleteModal}
      onHide={props?.handleMultipleDeleteModalClose}
    >
      <Modal.Header closeButton>
        {" "}
        <Modal.Title>{translate("Delete Location")}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {" "}
        {translate("Are you sure you want to delete all selected Location?")}
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant=""
          className="btn-null"
          onClick={props?.handleMultipleDeleteModalClose}
        >
          {" "}
          {translate("Cancel")}
        </Button>
        <Button
          variant=""
          className="delete"
          onClick={props?.handleMultipleLocationDelete}
        >
          {" "}
          {translate("Delete")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
