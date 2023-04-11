import { Button, Modal } from "react-bootstrap";
import { translate } from "../../helpers/common";

export default function DeleteAllContainerModal(props) {
  return (
    <Modal
      className="delete-location"
      show={props?.ShowMultipleDeleteModal}
      onHide={props?.handleMultipleDeleteModalClose}
    >
      <Modal.Header closeButton>
        {" "}
        <Modal.Title>{translate("Delete_Container_Type")}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {" "}
        {translate(
          "Are_you_sure_you_want_to_delete_all_selected_Containers_Type?"
        )}{" "}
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
