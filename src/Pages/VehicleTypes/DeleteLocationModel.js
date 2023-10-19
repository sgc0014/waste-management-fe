
import { Modal, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';

import { deleteSelectedVehiclesType, deleteSingleVehicleType } from '../../Redux/Action/fleetTypeAction';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { DELETE_LOCATION_TYPE, DELETE_SINGLE_VEHICLES_TYPE } from '../../Redux/Action/types';
import { translate } from '../../helpers/common';

function DeleteLocationTypeModel(props) {
  const { locationTypeDetails } = props;

  const dispatch = useDispatch();

  const { deletedSingleVehicleType } = useSelector((state) => state.fleetTypeReducer);

  useEffect(() => {
    if (deletedSingleVehicleType?.status === 204) {
      toast.success("Vehicle_Type_Deleted_Successfully.");
      dispatch({ type: DELETE_SINGLE_VEHICLES_TYPE, payload: false })
      props.onDelete();
    }
  }, [deletedSingleVehicleType]);

  function handleHideViewLocationDetailsModel() { props.onHide() }
  function handleCancelLocationTypeDetailsView() { props.onCancel() }
  function handleDeleteLocationTypeDetails() { dispatch(deleteSingleVehicleType(locationTypeDetails?.id)); }

  return (
    <Modal
      className="delete-location"
      show={props?.visibility}
      onHide={handleHideViewLocationDetailsModel}
      dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}

    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Delete_Vehicle_Type")}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        {translate("Are_you_sure_you_want_to_delete_this_Vehicle_type?")}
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