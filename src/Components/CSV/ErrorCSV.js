import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import spreadsheetIcon from "../../assets/images/spreadsheet-icon.png";
import "../../Css/csv.css";
import { downloadFileFrom } from "../../helpers/common";

export const ErrorCSV = (props) => {
  return (
    <Modal
      className="csv_model error_csv"
      show={props?.visibility}
      onHide={props?.onHide}
    >
      <Modal.Header closeButton>
        <Modal.Title className="model_title">Import CSV File</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="model_body_title">
          <h4>Error!</h4>
          <p>CSV File is not according to template</p>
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
        <Button variant="" className="return_list" onClick={props?.openUploadmodal}>
          Import Again
        </Button>
      </Modal.Body>
      <Modal.Footer>
        <Button className="cancel_button" onClick={props?.onHide}>
          Close
        </Button>
        {/* <Button className='import_button' variant="">Import  Another</Button> */}
      </Modal.Footer>
    </Modal>
  );
};
