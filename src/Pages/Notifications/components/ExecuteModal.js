import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { Typography, useTheme } from "@mui/material";
import { Box, styled } from "@mui/material";
import warningSvg from "../../../assets/images/warningSvg.svg";

const StyledButton1 = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme }) => ({
  backgroundColor: "#F5F8FA",
  color: "#7E8299",
  outline: "none",
  border: "none",
  padding: "10px 15px",
  fontSize:'14px',
  "&:hover": {
    backgroundColor: "#CDD2D4",
  },
}));

const StyledButton2 = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme }) => ({
  backgroundColor: theme.palette.success.main,
  outline: "none",
  border: "none",
  fontSize:'14px',
  padding: "10px 15px",
  "&:hover": {
    backgroundColor: "#fff",
    border: theme.palette.success.main,
    outline: theme.palette.success.main,
    color: theme.palette.success.main,
  },

  "&:active": {
    backgroundColor: theme.palette.success.main,
  },
}));

export const ExecuteModal = (props) => {
  const theme = useTheme();

  return (
    <Modal
      {...props}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      backdropClassName="zindex"
    >
      <Modal.Header closeButton>
        <Modal.Title
          id="contained-modal-title-vcenter d-flex align-items-center"
          style={{ fontSize: "22px", lineHeight: "27px", fontWeight: "500" }}
        >
          <img
            src={warningSvg}
            alt="warning"
            style={{ maxWidth: "35px", marginRight: ".6rem" }}
          />
          Send Alert
          <span style={{ color: theme.palette.violet.main }}>
            {" "}
            3453-4543534
          </span>{" "}
          Now ?
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Typography sx={{fontSize:"14px"}}>
          Are you sure you want to execute notification{" "}
          <span style={{ color: theme.palette.violet.main }}>
            3454-4543534{" "}
          </span>{" "}
          now?
        </Typography>
      </Modal.Body>
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          p: 2,
          bgcolor: theme.palette.background.paper,
          gap: 3,
        }}
      >
        <StyledButton1 onClick={props.onHide}>Cancel</StyledButton1>
        <StyledButton2 onClick={props.onHide}>Execute</StyledButton2>
      </Box>
    </Modal>
  );
};
