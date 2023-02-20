import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import uploadIcon from "./images/upload-icon.png";
import spreadsheetIcon from "./images/spreadsheet-icon.png";
import { Form } from "react-bootstrap";

const UploadCSV = () => {
  return (
    <div
      className="csv_model upload_csv modal show"
      style={{ display: "block", position: "initial" }}
    >
      <Modal.Dialog>
        <Modal.Header closeButton>
          <Modal.Title className="model_title">Import CSV File</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="model_body_title">
            <h4>Import file from computer</h4>
          </div>
          <div className="upload_file_box">
            <Form.Group className="upload_file_input">
              <Form.Control type="file" />
            </Form.Group>
            <img src={uploadIcon} alt="" />
            <h6>Select a file or drag and drop here</h6>
            <p>
              CSV file according to <b>sample spreadsheet template</b>
            </p>
            <Button variant="" className="upload_csv_button">
              Select File
            </Button>
          </div>
          <p className="spreadsheet_text">
            First download sample spreadsheet template{" "}
            <img src={spreadsheetIcon} alt="" />
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button className="cancel_button" variant="">
            Close
          </Button>
          <Button className="import_button" variant="" disabled>
            import
          </Button>
        </Modal.Footer>
      </Modal.Dialog>
    </div>
  );
};

export default UploadCSV;
