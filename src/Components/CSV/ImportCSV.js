import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import ProgressBar from "react-bootstrap/ProgressBar";
import spreadsheetIcon from "./images/spreadsheet-icon.png";

export const ImportCSV = () => {
  return (
    <div
      className="csv_model added_csv modal show"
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
            <h6 className="file_upload_title">File added</h6>
            <div className="ProgressBar_Box">
              <div className="ProgressBar_Box_text">
                <p>List.CSV</p>
                <p>5.7MB</p>
              </div>
              <div className="ProgressBar_line">
                <ProgressBar now={60} />
              </div>
            </div>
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
