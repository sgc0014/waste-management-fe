import { Button, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { deleteSelectedUsers } from "../../Redux/Action/userAction";

export const DeleteMultipleUserModal = ({ visibility, onHide, SelectedUsers }) => {
  const dispatch= useDispatch();
  const handledeleteSelectedUsers = () => {
    const Ids = SelectedUsers.join(",");
    dispatch(deleteSelectedUsers(Ids));
  };
  return (
    <Modal className="delete-location" show={visibility} onHide={onHide}>
      <Modal.Header closeButton>
        {" "}
        <Modal.Title>Delete Users</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {" "}
        Are you sure you want to delete all selected Users?
      </Modal.Body>
      <Modal.Footer>
        <Button variant="" className="btn-null" onClick={onHide}>
          Cancel
        </Button>
        <Button
          variant=""
          className="delete"
          onClick={handledeleteSelectedUsers}
        >
          Delete{" "}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};