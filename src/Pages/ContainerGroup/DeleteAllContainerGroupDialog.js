import { Button, Modal } from "react-bootstrap";
import { translate } from "../../helpers/common";

export default function DeleteAllContainerGroupDialog (props) {
  return (
    <Modal
      className="delete-location"
      show={props?.ShowMultipleDeleteModal}
      onHide={props?.handleMultipleDeleteModalClose}
    >
      <Modal.Header closeButton>
        {" "}
        <Modal.Title>Delete Container Group</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {" "}
        Are you sure you want to delete all selected Container Groups?{" "}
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
          onClick={props?.handleMultipleContainerGroupDelete}
        >
          {" "}
          {translate("Delete")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
