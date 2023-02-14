
import { Modal, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';

import { deleteLocationType } from '../../Redux/Action/locationAction';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { DELETE_LOCATION_TYPE } from './../../Redux/Action/types';

function DeleteLocationTypeModel(props) {
    const { locationTypeDetails } = props;

    const dispatch = useDispatch();

    const { suceessDeleteLocationType } = useSelector((state) => state.locationReducer);

    useEffect(() => {
        if (suceessDeleteLocationType === 204) {
            toast.success("Location Type Deleted Successfully.");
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
        >
            <Modal.Header closeButton>
                <Modal.Title>Delete Location Type</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                Are you sure you want to delete this location type?
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant=""
                    className="btn-null"
                    onClick={handleCancelLocationTypeDetailsView}
                >
                    Cancel
                </Button>

                <Button
                    variant=""
                    className="delete"
                    onClick={handleDeleteLocationTypeDetails}
                >
                    Delete
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default DeleteLocationTypeModel;