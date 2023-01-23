import { Modal } from 'react-bootstrap';
import { Button } from '@mui/material';

function DeleteLocationModel(props) {
    return (
        <Modal
            className="delete-location"
            show={props.visibility}
            onHide={props.onHide}
        >
            <Modal.Header closeButton>
                <Modal.Title>Delete Location</Modal.Title>{" "}
            </Modal.Header>
            <Modal.Body>
                <h6>Are you sure you want to delete this Location?</h6>{" "}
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
                    onClick={props.onDelete}>
                    Delete
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default DeleteLocationModel;