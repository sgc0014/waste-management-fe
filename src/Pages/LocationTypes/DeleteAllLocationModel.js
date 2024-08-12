import { Modal, Button } from 'react-bootstrap';

import { deleteSelectedLocationTypes, setInitialVal } from '../../Redux/Action/locationAction';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function DeleteAllLocationTypeModel(props) {
  const { selectLocationTypes } = props;
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();

  const { successSelectedDeleteLocationType } = useSelector((state) => state.locationReducer);

  useEffect(() => {
    if (successSelectedDeleteLocationType === 204) {
      dispatch(setInitialVal());
      toast.success("Location_Type_Deleted_Successfully.");
      props.onDelete();
    }
  }, [successSelectedDeleteLocationType]);

  function handleHideViewLocationDetailsModel() { props.onHide() }
  function handleCancelLocationTypeDetailsView() { props.onCancel() }
  function handleDeleteLocationTypeDetails() {
    const ids = Object.keys(selectLocationTypes);
    dispatch(deleteSelectedLocationTypes((
      ids.filter((id) => {
        return selectLocationTypes[id];
      })
    ).join(",")));
  }

  return (
    <Modal
      className="delete-location"
      show={props.visibility}
      onHide={handleHideViewLocationDetailsModel}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Delete_Location_Type")}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        {translate(
          "Are_you_sure_you_want_to_delete_all_selected_Location_types?"
        )}
      </Modal.Body>
      <Modal.Footer dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        <Button
          variant=""
          className="btn-null"
          onClick={handleCancelLocationTypeDetailsView}
        >
          {translate("Cancel")}
        </Button>

        <Button
          variant=""
          className="delete"
          onClick={handleDeleteLocationTypeDetails}
        >
          {translate("Delete")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default DeleteAllLocationTypeModel;