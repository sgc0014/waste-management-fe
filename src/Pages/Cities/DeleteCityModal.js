import { Button, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { deleteCity } from "../../Redux/Action/cityAction";
import { useTranslation } from "react-i18next";

export const DeleteCityModal = ({ visibility, onHide, ActionId }) => {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const DeleteCity = () => {
    dispatch(deleteCity(ActionId));
  };
  return (
    <Modal className="delete-location" show={visibility} onHide={onHide}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Delete_City")}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        {translate("Are_you_sure_you_want_to_delete_this_City?")}
      </Modal.Body>
      <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <Button variant="" className="btn-null" onClick={onHide}>
          {translate("Cancel")}
        </Button>
        <Button variant="" className="delete" onClick={DeleteCity}>
          {translate("Delete")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
