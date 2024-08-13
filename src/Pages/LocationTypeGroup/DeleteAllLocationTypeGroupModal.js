import { Modal } from 'react-bootstrap';
import { Button } from 'react-bootstrap';
import { deleteSelectedLocationGroups } from '../../Redux/Action/locationAction';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

function DeleteAllLocationTypeGroupModal(props) {
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()


  const { selectedLocationTypeGroup = {} } = props;

  const { successSelectedDeleteLocationGroup } = useSelector((state) => state.locationReducer);

  const deleteLocationTypeGroupDetails = () => {
    const ids = [];
    for (const id in selectedLocationTypeGroup) {
      if (selectedLocationTypeGroup[id]) {
        ids.push(id);
      }
    }
    dispatch(deleteSelectedLocationGroups(ids.join(',')));
  }

  useEffect(() => {
    if (successSelectedDeleteLocationGroup === 204) {
      toast.success("All Location Groups Deleted Successfully");
      props.onDelete();
    } if (successSelectedDeleteLocationGroup === 405
      || successSelectedDeleteLocationGroup === 500) {
      toast.error("Server Error!");
    }
  }, [successSelectedDeleteLocationGroup]);

  return (
    <Modal
      className="delete-location"
      show={props.visibility}
      onHide={props.onHide}
    >
      <Modal.Header closeButton>
        <Modal.Title>{translate("Delete_Location_Group")}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {translate(
          "Are_you_sure_you_want_to_delete_all_selected_Location_groups?"
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="" className="btn-null" onClick={props.onCancel}>
          {translate("Cancel")}
        </Button>

        <Button
          variant=""
          className="delete"
          onClick={deleteLocationTypeGroupDetails}
        >
          {translate("Delete")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default DeleteAllLocationTypeGroupModal;