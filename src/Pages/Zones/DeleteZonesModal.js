import { Button, Modal } from "react-bootstrap";
import { useTranslation } from "react-i18next";


export const DeleteZonesModal = ({
  showDeleteModal,
  handleDeleteModalClose,
  handleDeleteZoneFromModal,
}) => {
  const {t:translate} = useTranslation()

  return (
    <div className="table-models">
      <Modal
        className="delete-location"
        show={showDeleteModal}
        onHide={handleDeleteModalClose}
        dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

      >
        <Modal.Header closeButton>
          <Modal.Title>{translate("Delete_Zone")}</Modal.Title>
        </Modal.Header>
        <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
          {translate("Are_you_sure_you_want_to_delete_this_zone?")}
        </Modal.Body>
        <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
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