import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import uploadIcon from "../../assets/images/upload-icon.png";
import spreadsheetIcon from "../../assets/images/spreadsheet-icon.png";
import { Form } from "react-bootstrap";
import { toast } from "react-toastify";
import "../../Css/csv.css";
import { downloadFileFrom,  } from "../../helpers/common";
import { useTranslation } from "react-i18next";



const UploadCSV = (props) => {
  function handleDrop(event, flag) {
    event.preventDefault();
    const file = flag ? event.target.files[0] : event.dataTransfer.files[0];
    if (file && file.type !== "text/csv") {
      toast.error("Please select a CSV file.");
    } else {
      const name = file?.name;
      const size = (file?.size / (1024 * 1024)).toFixed(2);
      props?.setNext(name, size, file);
    }
  }

  function handleDragOver(event) {
    event.preventDefault();
  }
  function handleClick() {
    document.getElementById("file-input")?.click();
  }
  const {t:translate} = useTranslation()

  return (
    <Modal
      className="csv_model upload_csv"
      show={props?.visibility}
      onHide={props?.onHide}
    >
      <Modal.Header closeButton>
        <Modal.Title className="model_title">{translate("Import_CSV_File")}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="model_body_title">
          <h4>{translate("Import_file_from_computer")}</h4>
        </div>
        <div
          className="upload_file_box"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={handleClick}
        >
          <Form.Group className="upload_file_input">
            <Form.Control
              type="file"
              id="file-input"
              accept="text/csv"
              onChange={(e) => handleDrop(e, true)}
            />
          </Form.Group>
          <img src={uploadIcon} alt="" />
          <h6>{translate("Select_a_file_or_drag_and_drop_here")}</h6>
          <p>
            {translate("CSV_file_according_to")} <b>{translate("sample_spreadsheet_template")}</b>
          </p>

          <Button className="upload_csv_button">{translate("Select_File")}</Button>
        </div>
        <p
          className="spreadsheet_text"
          onClick={() => downloadFileFrom(props?.downloadURL)}
        >
          {translate("First_download_sample_spreadsheet_template")}{" "}
          <img src={spreadsheetIcon} alt="" />
        </p>
      </Modal.Body>
      <Modal.Footer>
        <Button className="cancel_button" onClick={props?.onHide}>
          {translate("Close")}
        </Button>
        {/* <Button className="import_button" variant="" onClick={()=> props?.setNext()}>
          import
        </import { translate } from './../../helpers/common';
Button> */}
      </Modal.Footer>
    </Modal>
  );
};

export default UploadCSV;
