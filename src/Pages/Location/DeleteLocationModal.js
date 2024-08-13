import { Modal } from 'react-bootstrap';
import { Button } from '@mui/material';
import { useTranslation } from 'react-i18next';

function DeleteLocationModel(props) {
  const {t:translate} = useTranslation()

  return (
    <Modal
      className="delete-location"
      show={props.visibility}
      onHide={props.onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Delete_Location")}</Modal.Title>{" "}
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <h6>{translate("Are_you_sure_you_want_to_delete_this_Location?")}</h6>{" "}
      </Modal.Body>
      <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <Button variant="" className="btn-null" onClick={props.onCancel}>
          {translate("Cancel")}
        </Button>
        <Button variant="" className="delete" onClick={props.onDelete}>
          {translate("Delete")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default DeleteLocationModel;