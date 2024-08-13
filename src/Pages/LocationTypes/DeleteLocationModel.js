
import { Modal, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';

import { deleteLocationType } from '../../Redux/Action/locationAction';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { DELETE_LOCATION_TYPE } from './../../Redux/Action/types';
import { useTranslation } from 'react-i18next';

function DeleteLocationTypeModel(props) {
  const { locationTypeDetails } = props;
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();

  const { suceessDeleteLocationType } = useSelector((state) => state.locationReducer);

  useEffect(() => {
    if (suceessDeleteLocationType === 204) {
      toast.success("Location_Type_Deleted_Successfully.");
      dispatch({ type: DELETE_LOCATION_TYPE, payload: false })
      props.onDelete();
    }
  }, [suceessDeleteLocationType]);

  function handleHideViewLocationDetailsModel() { props.onHide() }
  function handleCancelLocationTypeDetailsView() { props.onCancel() }
  function handleDeleteLocationTypeDetails() { dispatch(deleteLocationType(locationTypeDetails?.id)); }

  return (
    <Modal
      className="delete-location"
      show={props?.visibility}
      onHide={handleHideViewLocationDetailsModel}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Delete_Location_Type")}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        {translate("Are_you_sure_you_want_to_delete_this_location_type?")}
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

export default DeleteLocationTypeModel;