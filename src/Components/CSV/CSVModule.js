import { useState } from "react";
import UploadCSV from "./UploadCSV";
import { ImportCSV } from "./ImportCSV";
import { SuccessCSV } from "./SuccessCSV";
import { ErrorCSV } from "./ErrorCSV";
import axios1 from "../../axiosConfig";
import { toast } from "react-toastify";

export const CSVModule = (props) => {
  const [importCsvVisible, setImportCsvVisible] = useState(false);
  const [CSVName, setCSVName] = useState("");
  const [CSVSize, setCSVSize] = useState("");
  const [progress, setProgress] = useState(0);
  const [csvFile, setcsvFile] = useState();
  const [successCsvVisible, setSuccessCsvVisible] = useState(false);
  const [errorCsvVisible, setErrorCsvVisible] = useState(false);

    const onHandleImport = () => {
        const formData = new FormData();
        formData.append("csv_file", csvFile);
        axios1
          .post(props?.uploadURL, formData, {
            onUploadProgress: (data) => {
              //Set the progress value to show the progress bar
              setProgress(Math.round((100 * data.loaded) / data.total));
            },
          })
          .then((data) => {
            setImportCsvVisible(false);
            setSuccessCsvVisible(true);
            setProgress(0);
            props?.onSuccess();
          })
          .catch((error) => {
            toast.error(error?.response?.data?.message || "Something went wrong. Please try again!!");
            setProgress(0);
            setImportCsvVisible(false);
            setErrorCsvVisible(true);
          });
    };
  return (
    <>
      <UploadCSV
        visibility={props?.visibility}
        onHide={() => props?.setVisibility(false)}
        setNext={(name, size, file) => {
          setCSVName(name);
          setCSVSize(size);
          props?.setVisibility(false);
          setImportCsvVisible(true);
          setcsvFile(file);
        }}
        downloadURL={props?.downloadURL}
      />
      <ImportCSV
        visibility={importCsvVisible}
        name={CSVName}
        size={CSVSize}
        progress={progress}
        onHide={() => setImportCsvVisible(false)}
        onHandleImport={onHandleImport}
        downloadURL={props?.downloadURL}
      />
      <SuccessCSV
        visibility={successCsvVisible}
        onHide={() => {
          setSuccessCsvVisible(false);
        }}
        openUploadmodal={() => {
          setSuccessCsvVisible(false);
          props?.setVisibility(true);
        }}
      />
      <ErrorCSV
        visibility={errorCsvVisible}
        onHide={() => {
          setErrorCsvVisible(false);
        }}
        openUploadmodal={() => {
          setErrorCsvVisible(false);
          props?.setVisibility(true);
        }}
        downloadURL={props?.downloadURL}
      />
    </>
  );
};
