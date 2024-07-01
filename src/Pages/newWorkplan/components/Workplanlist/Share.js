import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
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
import { useDispatch, useSelector } from "react-redux";
import shareSvg from "../../../../assets/images/share.svg";
import avatar from "../../../../assets/images/avatar.svg";
import link from "../../../../assets/images/link.svg";
import { translate } from ".././../../../helpers/common";
import { shareWorkplan } from "@/Redux/Action/workplanAction";

const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  flex: "1",
  direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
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

  const handleClose = (e) => {
    e.stopPropagation();

    onClose();
  };
  const { AuthData } = useSelector((state) => state.authReducer);

  const handleChange = (event) => {
    setType(event.target.value);
  };

  return (
    <Dialog disableScrollLock={true} onClose={handleClose} open={open}>
      <Box
        sx={{
          minWidth: "600px",
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        }}
      >
        <Box p={"20px 29px"} display={"flex"} justifyContent={"space-between"}>
          <Typography
            textAlign={
              localStorage.getItem("language") === "he" ? "right" : "left"
            }
            fontSize={'1.3rem'}
          >
            {translate("Share this workplan")}{" "}
          </Typography>
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ background: "#EFF2F5", marginBottom: "13px" }} />
        <Box
          p={"0 34px 29px"}
          display={"flex"}
          flexDirection={"column"}
          gap={"10px"}
        >
          <Typography
            textAlign={
              localStorage.getItem("language") === "he" ? "right" : "left"
            }
          >
            {translate("Share via email")}
          </Typography>
          <Box display={"flex"} gap={"10px"}>
            <StyledTextField
              placeholder={translate("Email")}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              sx={{ flex: "1" }}
            ></StyledTextField>
            <Box position={'relative'} display={"flex"} flexDirection={"column"} >
              <Typography
                textAlign={
                  localStorage.getItem("language") === "he" ? "right" : "left"
                }
                sx={{position:'absolute',top:'-31px'}}
              >
                {translate("Role")}
              </Typography>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={type}
                onChange={handleChange}
                inputProps={{ "aria-label": "Without label" }}
                displayEmpty
              >
                <MenuItem value={"viewer"}>
                  {translate("Share as Viewer")}
                </MenuItem>
                <MenuItem value={"editor"}>
                  {translate("Share as Editor")}
                </MenuItem>
              </Select>
            </Box>

            <Button
              sx={{
                backgroundColor: "purple",
                color: "white",
                minWidth: "115px",
              }}
              variant={"contained"}
              onClick={() => sendData()}
            >
              {translate("Share")}
            </Button>
          </Box>
          <Typography
            textAlign={
              localStorage.getItem("language") === "he" ? "right" : "left"
            }
            fontSize={"small"}
            color="black"
          >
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

export default function Share({ open, handleClickOpen, handleClose }) {
  const [email, setEmail] = React.useState("");
  const [type, setType] = React.useState("viewer");
  const dispatch = useDispatch()

  React.useEffect(() => {
    if (!open) setEmail("");
  }, [open]);

  const sendData = async () => {
    dispatch(shareWorkplan({ email, type ,workplanId:open?.id}));
  };
  return (
    <div>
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
        handleClickOpen={handleClickOpen}
      />
    </div>
  );
}
