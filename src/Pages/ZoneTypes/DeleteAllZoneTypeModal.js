
import { Modal, Button } from 'react-bootstrap';

function DeleteAllZoneTypeModal(props) {
    return (
        <Modal
            className="delete-location"
            show={props.ShowMultipleDeleteModal}
            onHide={props.handleMultipleDeleteModalClose}
        >
            <Modal.Header closeButton>
                <Modal.Title>Delete Zone Type</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                Are you sure you want to delete all selected Location groups?
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant=""
                    className="btn-null"
                    onClick={props.handleMultipleDeleteModalClose}
                >
                    Cancel
                </Button>

                <Button
                    variant=""
                    className="delete"
                    onClick={props.handleMultipleZoneTypeDelete}
                >
                    Delete
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default DeleteAllZoneTypeModal;