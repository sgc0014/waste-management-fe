import { Button, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { deleteSelectedUsers } from "../../Redux/Action/userAction";
import { useTranslation } from "react-i18next";

export const DeleteMultipleUserModal = ({
  visibility,
  onHide,
  SelectedUsers,
}) => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const handledeleteSelectedUsers = () => {
    const Ids = SelectedUsers.join(",");
    dispatch(deleteSelectedUsers(Ids));
  };
  return (
    <Modal className="delete-location" show={visibility} onHide={onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        {" "}
        <Modal.Title>{translate("Delete Users")}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {" "}
        {translate("Are you sure you want to delete all selected Users?")}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="" className="btn-null" onClick={onHide}>
          {translate("Cancel")}{" "}
        </Button>
        <Button
          variant=""
          className="delete"
          onClick={handledeleteSelectedUsers}
        >
          {translate("Delete")}

        </Button>
      </Modal.Footer>
    </Modal>
  );
};
