import { Modal, Button } from 'react-bootstrap';

import { deleteSelectedVehiclesType, setInitialVal } from '../../Redux/Action/fleetTypeAction';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { translate } from '../../helpers/common';
import { DELETE_MULTIPLE_VEHICLES_TYPE } from '@/Redux/Action/types';

function DeleteAllLocationTypeModel(props) {
  const { selectLocationTypes } = props;

  const dispatch = useDispatch();

  const { deletedSelectedVehicles } = useSelector((state) => state.fleetTypeReducer);

  useEffect(() => {
    if (deletedSelectedVehicles?.status === 204) {
      dispatch(setInitialVal());
      toast.success("Vehicle_Type_Deleted_Successfully.");
      dispatch({ type: DELETE_MULTIPLE_VEHICLES_TYPE, payload: false })

      props.onDelete();
    }
  }, [deletedSelectedVehicles]);

  function handleHideViewLocationDetailsModel() { props.onHide() }
  function handleCancelLocationTypeDetailsView() { props.onCancel() }
  function handleDeleteLocationTypeDetails() {
    const ids = Object.keys(selectLocationTypes);
    dispatch(deleteSelectedVehiclesType((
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
        <Modal.Title>{translate("Delete_Vehicle_Type")}</Modal.Title>
      </Modal.Header>
      <Modal.Body dir={localStorage.getItem('language') === "he" ? "rtl" : "ltr"}>
        {translate(
          "Are_you_sure_you_want_to_delete_all_selected_Vehicle_types?"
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