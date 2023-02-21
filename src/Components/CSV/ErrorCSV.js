import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import spreadsheetIcon from "../../assets/images/spreadsheet-icon.png";
import "../../Css/csv.css";

export const ErrorCSV = () => {
  return (
    <div
      className="csv_model error_csv modal show"
      style={{ display: "block", position: "initial" }}
    >
      <Modal.Dialog>
        <Modal.Header closeButton>
          <Modal.Title className="model_title">Import CSV File</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="model_body_title">
            <h4>Error!</h4>
            <p>CSV File is not according to template</p>
          </div>
          <p className="spreadsheet_text">
            First download sample spreadsheet template{" "}
            <img src={spreadsheetIcon} alt="" />
          </p>
          <Button variant="" className="return_list">
            Import Again
          </Button>
        </Modal.Body>
        <Modal.Footer>
          <Button className="cancel_button" variant="">
            Close
          </Button>
          {/* <Button className='import_button' variant="">Import  Another</Button> */}
        </Modal.Footer>
      </Modal.Dialog>
    </div>
  );
};
