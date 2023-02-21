import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import uploadIcon from "../../assets/images/upload-icon.png";
import spreadsheetIcon from "../../assets/images/spreadsheet-icon.png";
import { Form } from "react-bootstrap";
import "../../Css/csv.css";
import { useState } from "react";

const UploadCSV = (props) => {
  const [csvData, setCsvData] = useState([]);
  const [visibility, setVisibility] = useState(true);

  function handleDrop(event) {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    const name= file?.name
    const size = (file?.size / (1024 * 1024)).toFixed(2);
    props?.setNext(name,size,file);
  }

  function handleDragOver(event) {
    event.preventDefault();
  }
  return (
    <Modal
      className="csv_model upload_csv"
      show={props?.visibility}
      onHide={props?.onHide}
    >
      <Modal.Header closeButton>
        <Modal.Title className="model_title">Import CSV File</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="model_body_title">
          <h4>Import file from computer</h4>
        </div>
        <div
          className="upload_file_box"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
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
        {/* <Button className="import_button" variant="" onClick={()=> props?.setNext()}>
          import
        </Button> */}
      </Modal.Footer>
    </Modal>
  );
};

export default UploadCSV;
