import { Modal, Button } from 'react-bootstrap';

import { deleteSelectedLocationTypes, setInitialVal } from '../../Redux/Action/locationAction';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useEffect } from 'react';

function DeleteAllLocationTypeModel(props) {
    const { selectLocationTypes } = props;

    const dispatch = useDispatch();

    const { successSelectedDeleteLocationType } = useSelector((state) => state.locationReducer);

    useEffect(() => {
        if (successSelectedDeleteLocationType === 204) {
            dispatch(setInitialVal());
            toast.success("Location Type Deleted Successfully.");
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
        >
            <Modal.Header closeButton>
                <Modal.Title>Delete Location Type</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                Are you sure you want to delete all selected Location types?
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

export default DeleteAllLocationTypeModel;