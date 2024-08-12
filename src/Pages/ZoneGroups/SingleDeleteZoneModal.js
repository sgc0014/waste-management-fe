import { Button, Modal } from "react-bootstrap";
import { useTranslation } from "react-i18next";

export const SingleDeleteZoneModal = ({
  showDeleteModal,
  handleDeleteModalClose,
  deleteLocationTypeGroup,
}) => {
  const {t:translate} = useTranslation()

  return (
    <Modal
      className="delete-location"
      show={showDeleteModal}
      onHide={handleDeleteModalClose}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Delete_Zone_Group")}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {translate("Are_you_sure_you_want_to_delete_this_Zone_Group?")}
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant=""
          className="btn-null"
          onClick={handleDeleteModalClose}
        >
          {translate("Cancel")}
        </Button>

        <Button variant="" className="delete" onClick={deleteLocationTypeGroup}>
          {translate("Delete")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
