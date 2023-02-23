import { Button, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { deleteCity } from "../../Redux/Action/cityAction";

export const DeleteCityModal = ({ visibility, onHide, ActionId }) => {
  const dispatch = useDispatch();
  const DeleteCity = () => {
    dispatch(deleteCity(ActionId));
  };
  return (
    <Modal className="delete-location" show={visibility} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Delete City</Modal.Title>
      </Modal.Header>
      <Modal.Body>Are you sure you want to delete this City?</Modal.Body>
      <Modal.Footer>
        <Button variant="" className="btn-null" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="" className="delete" onClick={DeleteCity}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
