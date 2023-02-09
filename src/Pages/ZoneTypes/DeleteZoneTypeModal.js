import { Modal, Button } from 'react-bootstrap';

function DeleteZoneTypeModal(props) {
    return (
        <Modal
            className="delete-location"
            show={props.showDeleteModal}
            onHide={props.handleDeleteModalClose}
        >
            <Modal.Header closeButton>
                <Modal.Title>Delete Zone Type</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                Are you sure you want to delete this Zone Type?
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant=""
                    className="btn-null"
                    onClick={props.handleDeleteModalClose}
                >
                    Cancel
                </Button>
                <Button variant="" className="delete" onClick={props.deleteLocationType}>
                    Delete
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default DeleteZoneTypeModal;