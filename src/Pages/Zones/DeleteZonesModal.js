import { Button, Modal } from "react-bootstrap";
import { translate } from "../../helpers/common";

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
          <Modal.Title>{translate("Delete Zone")}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {translate("Are you sure you want to delete this zone?")}
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant=""
            className="btn-null"
            onClick={handleDeleteModalClose}
          >
            {translate("Cancel")}
          </Button>

          <Button
            variant=""
            className="delete"
            onClick={handleDeleteZoneFromModal}
          >
            {translate("Delete")}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};