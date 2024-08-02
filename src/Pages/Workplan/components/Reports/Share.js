import Close from "@mui/icons-material/Close";
import ShareIcon from "@mui/icons-material/Share";
import {
  Box,
  Divider,
  IconButton,
  MenuItem,
  Select,
  TextField,
  styled,
} from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";
import * as React from "react";
import axios1 from "../../../../axiosConfig1";
import { ToastContainer, toast } from "react-toastify";
import { useSelector } from "react-redux";
import { translate } from "./../../../../helpers/common";
import moment from "moment";

const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  flex: "1",
  direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'

}));
const Typo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: "12px",
  color: "typo",
}));

function SimpleDialog(props) {
  const { onClose, email, open, setEmail, type, setType, sendData } = props;

  const handleClose = () => {
    onClose();
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };

  const handleChange = (event) => {
    setType(event.target.value);
  };

  return (
    <Dialog disableScrollLock={true} onClose={handleClose} open={open}>
      <Box sx={{ minWidth: "600px" }}>
        <Box p={"34px 29px"} display={"flex"} justifyContent={"space-between"}>
          <Typography>
            {translate("Share")}{" "}
            {/* {!!selected?.length ? `(${selected.length})` : ""}{" "} */}
            {translate("Reports")}
          </Typography>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ background: "#EFF2F5" }} />
        <Box
          p={"0 34px 29px"}
          display={"flex"}
          flexDirection={"column"}
          gap={"10px"}
        >
          <Typography>{translate("Share via email")}</Typography>
          <Box display={"flex"} gap={"10px"}>
            <StyledTextField
              placeholder={translate("Email")}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              sx={{ flex: "1" }}
            ></StyledTextField>
            {/* <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={type}
              label="Age"
              onChange={handleChange}
            >
              <MenuItem value={"xls"}>{translate("Share as .XLS")}</MenuItem>
              <MenuItem value={"csv"}>{translate("Share as .CSV")}</MenuItem>
              <MenuItem value={"pdf"}>{translate("Share as .Pdf")}</MenuItem>
            </Select> */}
            <Button
              sx={{
                backgroundColor: "purple",
                color: "white",
                minWidth: "115px",
              }}
              variant={"contained"}
              onClick={sendData}
            >
              {translate("Share")}
            </Button>
          </Box>
          <Typography fontSize={"small"} color="black">
            {translate("Add the email you want to share with")} <br />{" "}
            {translate("comma between each mail")}
          </Typography>
        </Box>
      </Box>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

export default function Share({ reportType, data }) {
  const {
    executedData,
  } = useSelector((state) => state.workplanReducer);

  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [type, setType] = React.useState("csv");



  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setEmail("");
    setOpen(false);
  };
  const sendData = async () => {
    axios1
      .get(
        reportType === "detailed"
          ? `api/work_plan/report/details/${data?.WORK_PLAN_ID ?? executedData?.WORK_PLAN_ID}/download`
          : `api/work_plan/report/summery/${data?.WORK_PLAN_ID ?? executedData?.WORK_PLAN_ID}/download`,
        {
          params: {
            occurence_from: data?.EXECUTION_DATE ?? executedData?.EXECUTION_DATE,
            occurence_to: data?.EXECUTION_DATE ?? executedData?.EXECUTION_DATE,
            email: email
          }
        }
      )
      .then((res) => {
        if (
          (reportType === "detailed" || reportType === "summary") &&
          type === "csv"
        ) {
          toast.success(
            "File being generated. You will receive an email soon."
          );
        } else {
          toast.success("Email sent successfully");
        }

        handleClose();
      });
  };
  return (
    <div>
      {reportType === "detailed" ? (
        <Button
          onClick={handleClickOpen}
          variant={"contained"}
          color="success"
          endIcon={<ShareIcon />}
        >
          {translate("Share")}
        </Button>
      ) : (
        <ShareIcon
          onClick={handleClickOpen}
          sx={{ color: "#BFC0CC", fontSize: "2rem" }}
        />
      )}

      <SimpleDialog
        selectedValue={email}
        setSelectedValue={setEmail}
        open={open}
        onClose={handleClose}
        type={type}
        setType={setType}
        sendData={sendData}
        email={email}
        setEmail={setEmail}
      />
    </div>
  );
}
