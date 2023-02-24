import { Button, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { deleteSingleUser } from "../../Redux/Action/userAction";

export const DeleteSingleUserModal = ({ userId, visibility, onHide }) => {
  const dispatch = useDispatch();
  const handleDeleteUser = () => {
    dispatch(deleteSingleUser(userId));
  };
  return (
    <Modal className="delete-location" show={visibility} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Delete User</Modal.Title>
      </Modal.Header>
      <Modal.Body>Are you sure you want to delete this User?</Modal.Body>
      <Modal.Footer>
        <Button variant="" className="btn-null" onClick={onHide}>
          Cancel
        </Button>

        <Button variant="" className="delete" onClick={handleDeleteUser}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
