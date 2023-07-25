import {
  ClickAwayListener,
  Divider,
  IconButton,
  Typography as MuiTypography,
  Typography,
  styled,
  Box,
} from "@mui/material";
import Popper from "@mui/material/Popper";
import Fade from "@mui/material/Fade";
import ResetButton from "../../../../ResetButton";
import { Add, Remove } from "@mui/icons-material";
import dotsSvg from "../../../../../../../../../assets/images/dots-vertical.svg";
import React from "react";
import refreshSvg from "../../../../../../../../../assets/images/refresh.svg";
import pencilSvg from "../../../../../../../../../assets/images/pencil-outline.svg";
import deleteSvg from "../../../../../../../../../assets/images/delete-outline.svg";
import eyeOutlineSvg from "../../../../../../../../../assets/images/eye-outline.svg";
import { BackButton } from "@/Components/Buttons";
import { useSelector } from "react-redux";
const StyledBox = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer",
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "18.72px",
  color: active ? theme.palette.success.main : "black",
}));
const ThresholdList = ({ handleReset, setMode, setActiveTab }) => {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const { previewMode } = useSelector((state) => state.workplanReducer);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? "transition-popper" : undefined;
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Box className={"test"} sx={{ position: "relative", height: "100%" }}>
      <Box mt={"20px"}>
        <Divider />
        <Box
          m={"10px 0"}
          width={"266px"}
          sx={{ cursor: "pointer" }}
          padding={"8px 16px 8px 22px"}
          bgcolor={"#FBFAFA"}
          border={"1px solid #DDDDDD"}
          borderRadius={"40px"}
          onClick={() => setMode("Add")}
        >
          <MuiTypography>Create your first Threshold {">"} </MuiTypography>
        </Box>

        <Divider />

        <Box pt={"10px"} pl={"20px"}>
          <Box
            width={"100%"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
            p={"16px 0"}
            borderBottom={"1px solid #E2E2E2"}
            onClick={() => setMode("view")}
          >
            <ClickAwayListener onClickAway={handleClose}>
              <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                <Typography3>Threshold 1</Typography3>
                <img
                  src={dotsSvg}
                  alt="dots"
                  style={{ marginLeft: "10px" }}
                  aria-describedby={id}
                  type="button"
                  onClick={handleClick}
                />
              </Box>
            </ClickAwayListener>
            <Box display={"flex"} gap={"4px"}>
              <IconButton
                onClick={() => {}}
                sx={{
                  border: "1px solid #5E5E5E",
                  width: "32px",
                  height: "32px",
                }}
              >
                <Add />
              </IconButton>
              <IconButton
                onClick={() => {}}
                sx={{
                  border: "1px solid #5E5E5E",
                  width: "32px",
                  height: "32px",
                }}
              >
                <Remove />
              </IconButton>
            </Box>
          </Box>
          {/* <MuiTypography fontSize={'12px'}>Description of what <br /> is the functionality of threshold </MuiTypography> */}
        </Box>
      </Box>

      {/* Popper */}

      <Popper
        id={id}
        open={open}
        anchorEl={anchorEl}
        transition
        placement="right"
        style={{
          zIndex: "1800",
          marginLeft: "1rem",
        }}
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Box
              sx={{
                p: 3,
                bgcolor: "background.paper",
                boxShadow: "0px 0px 20px 10px rgba(0, 0, 0, 0.05)",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "1.3rem",
                width: "170px",
              }}
            >
              <StyledBox>
                {" "}
                <img src={refreshSvg} alt="icon" />{" "}
                <Typography fontSize={"14px"}>Duplicate</Typography>
              </StyledBox>
              <StyledBox>
                {" "}
                <img src={eyeOutlineSvg} alt="icon" />{" "}
                <Typography fontSize={"14px"}>View</Typography>
              </StyledBox>
              <StyledBox>
                {" "}
                <img src={pencilSvg} alt="icon" />{" "}
                <Typography fontSize={"14px"}>Edit</Typography>
              </StyledBox>
              <StyledBox>
                {" "}
                <img src={deleteSvg} alt="icon" />{" "}
                <Typography fontSize={"14px"}>Delete</Typography>
              </StyledBox>
            </Box>
          </Fade>
        )}
      </Popper>

      <Box sx={{ position: "absolute", bottom: "2.6rem", left: "1rem" }}>
        {!previewMode && <BackButton onClick={() => setActiveTab("when")} />}
      </Box>
    </Box>
  );
};

export default ThresholdList;
