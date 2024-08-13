
import { Button, Modal } from "react-bootstrap";
import { useTranslation } from "react-i18next";

export default function DeleteAllZoneModal(props) {
  const {t:translate} = useTranslation()

  return (
    <Modal
      className="delete-location"
      show={props?.ShowMultipleDeleteModal}
      onHide={props?.handleMultipleDeleteModalClose}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        {" "}
        <Modal.Title>{'Delete Zone'}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        {" "}
        {("Are you sure you want to delete this zones?")}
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
          onClick={props?.handleMultipleLocationDelete}
        >
          {" "}
          {translate("Delete")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
