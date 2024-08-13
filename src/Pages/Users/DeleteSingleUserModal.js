import { Button, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { deleteSingleUser } from "../../Redux/Action/userAction";
import { useTranslation } from "react-i18next";

export const DeleteSingleUserModal = ({ userId, visibility, onHide }) => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const handleDeleteUser = () => {
    dispatch(deleteSingleUser(userId));
  };
  return (
    <Modal
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

      className="delete-location" show={visibility} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>{translate("Delete User")}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{translate("Are you sure you want to delete this User?")}</Modal.Body>
      <Modal.Footer>
        <Button variant="" className="btn-null" onClick={onHide}>
          {translate("Cancel")}
        </Button>

        <Button variant="" className="delete" onClick={handleDeleteUser}>
          {translate("Delete")}
          {translate}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
