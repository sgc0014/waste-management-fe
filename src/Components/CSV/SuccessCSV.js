import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import "../../Css/csv.css";

export const SuccessCSV = () => {
  return (
    <div
      className="csv_model success_csv modal show"
      style={{ display: "block", position: "initial" }}
    >
      <Modal.Dialog>
        <Modal.Header closeButton>
          <Modal.Title className="model_title">Import CSV File</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="model_body_title">
            <h4>Success!</h4>
            <p>List has been updated with your CSV file</p>
          </div>
          <Button variant="" className="return_list">
            Return to List
          </Button>
        </Modal.Body>
        <Modal.Footer>
          <Button className="cancel_button" variant="">
            Close
          </Button>
          <Button className="import_button" variant="">
            Import Another
          </Button>
        </Modal.Footer>
      </Modal.Dialog>
    </div>
  );
};
