import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import "../../Css/csv.css";

export const SuccessCSV = (props) => {
  return (
    <Modal
      className="csv_model success_csv"
      show={props?.visibility}
      onHide={props?.onHide}
    >
      <Modal.Header closeButton>
        <Modal.Title className="model_title">Import CSV File</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="model_body_title">
          <h4>Success!</h4>
          <p>List has been updated with your CSV file</p>
        </div>
        <Button variant="" className="return_list" onClick={props?.onHide}>
          Return to List
        </Button>
      </Modal.Body>
      <Modal.Footer>
        <Button className="cancel_button" onClick={props?.onHide}>
          Close
        </Button>
        <Button className="import_button" onClick={props?.openUploadmodal}>
          Import Another
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
