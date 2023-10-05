import { Button, Modal } from "react-bootstrap";
import { translate } from "../../helpers/common";

export default function DeleteAllContainerGroupDialog(props) {
  return (
    <Modal
      className="delete-location"
      show={props?.ShowMultipleDeleteModal}
      onHide={props?.handleMultipleDeleteModalClose}
    >
      <Modal.Header closeButton>
        {" "}
        <Modal.Title>{translate("Delete_Container_Group")}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        {" "}
        {translate(
          "Are_you_sure_you_want_to_delete_all_selected_Container_Groups?"
        )}{" "}
      </Modal.Body>
      <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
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
