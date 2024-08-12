import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import ProgressBar from "react-bootstrap/ProgressBar";
import spreadsheetIcon from "../../assets/images/spreadsheet-icon.png";
import "../../Css/csv.css";
import { downloadFileFrom } from "../../helpers/common";
import { useTranslation } from "react-i18next";


export const ImportCSV = (props) => {
  const {t:translate} = useTranslation()

  return (
    <Modal
      show={props?.visibility}
      onHide={props?.onHide}
      className="csv_model added_csv"
    >
      <Modal.Header closeButton>
        <Modal.Title className="model_title">{translate("Import_CSV_File")}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="model_body_title">
          <h4>{translate("Import_file_from_computer")}</h4>
        </div>
        <div className="upload_file_box">
          <h6 className="file_upload_title">{translate("File_added")}</h6>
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
        <Button
          className="import_button"
          onClick={() => props.onHandleImport()}
        >
          {translate("import")}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
