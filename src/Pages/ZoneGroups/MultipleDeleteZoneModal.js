import { Button, Modal } from "react-bootstrap";
import { translate } from "../../helpers/common";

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
        <Modal.Title>{translate("Delete_Zone_Group")}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {translate("Are_you_sure_you_want_to_delete_all_selected_Zone_Groups?")}
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant=""
          className="btn-null"
          onClick={handleMultipleDeleteModalClose}
        >
          {translate("Cancel")}
        </Button>

        <Button
          variant=""
          className="delete"
          onClick={handleMultipleZoneGroupDelete}
        >
          {translate("Delete")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
