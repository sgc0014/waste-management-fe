import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import ProgressBar from "react-bootstrap/ProgressBar";
import spreadsheetIcon from "../../assets/images/spreadsheet-icon.png";
import "../../Css/csv.css";
import { downloadFileFrom } from "../../helpers/common";

export const ImportCSV = (props) => {
  return (
    <Modal
      show={props?.visibility}
      onHide={props?.onHide}
      className="csv_model added_csv"
    >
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
              <p>{props?.name}</p>
              <p>{props?.size}MB</p>
            </div>
            <div className="ProgressBar_line">
              <ProgressBar now={props?.progress} />
            </div>
          </div>
        </div>
        <p
          className="spreadsheet_text"
          onClick={() =>
            downloadFileFrom("/location/getSampleCSVFileForLocation/")
          }
        >
          First download sample spreadsheet template{" "}
          <img src={spreadsheetIcon} alt="" />
        </p>
      </Modal.Body>
      <Modal.Footer>
        <Button className="cancel_button" onClick={props?.hide}>
          Close
        </Button>
        <Button
          className="import_button"
          onClick={() => props.onHandleImport()}
        >
          import
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
