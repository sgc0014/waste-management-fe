import { Modal } from 'react-bootstrap';
import { Button } from 'react-bootstrap';
import { deleteLocationGroup } from './../../Redux/Action/locationAction';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

function DeleteLocationTypeGroupModal(props) {
    const dispatch = useDispatch();
    const {t:translate} = useTranslation()

    const { locationTypeGroupDetails = {} } = props;

    const { successDeleteLocationGroup } = useSelector((state) => state.locationReducer);

    const deleteLocationTypeGroupDetails = () => {
        dispatch(deleteLocationGroup(locationTypeGroupDetails?.id));
    }

    useEffect(() => {
        if (successDeleteLocationGroup === 204) {
            toast.success("Location Groups Deleted Successfully");
            props.onDelete();
        } if (successDeleteLocationGroup === 405
            || successDeleteLocationGroup === 500) {
            toast.error("Server Error!");
        }
    }, [successDeleteLocationGroup]);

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
          {translate("Are_you_sure_you_want_to_delete_this_location_group?")}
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

export default DeleteLocationTypeGroupModal;