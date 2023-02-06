import { Modal } from 'react-bootstrap';
import { Button } from 'react-bootstrap';
import { deleteLocationGroup } from './../../Redux/Action/locationAction';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { useSelector } from 'react-redux';

function DeleteLocationTypeGroupModal(props) {
    const dispatch = useDispatch();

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
                <Modal.Title>Delete Location Group</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                Are you sure you want to delete this location group?
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant=""
                    className="btn-null"
                    onClick={props.onCancel}
                >
                    Cancel
                </Button>

                <Button
                    variant=""
                    className="delete"
                    onClick={deleteLocationTypeGroupDetails}
                >
                    Delete
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default DeleteLocationTypeGroupModal;