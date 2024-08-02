import { Button, Modal } from "react-bootstrap"

const ConfrimModal = ({ show, onCancel, onOkay, title, message, okButtonTitle,cancelButton='No' }) => {
    return (
        <Modal className="delete-location" show={show} onHide={onCancel} >
            <Modal.Header closeButton><Modal.Title>{title}</Modal.Title>  </Modal.Header>
            <Modal.Body>{message} </Modal.Body>
            <Modal.Footer className="justify-content-end">
                <Button variant="" className="btn-null" onClick={onCancel} >   {cancelButton} </Button>
                <Button variant="" className="delete" onClick={onOkay}>  {okButtonTitle}  </Button>
            </Modal.Footer>
        </Modal>
    )
}

export default ConfrimModal