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
import { useDispatch, useSelector } from "react-redux";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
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
  const dispatch = useDispatch()
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const { previewMode, thresholdList, selectedThresholdList } = useSelector((state) => state.workplanReducer);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? "transition-popper" : undefined;
  const handleClose = () => {
    setOpen(false);
  };

  const checkifSelected = (threshold) => selectedThresholdList.find(el => el?.id === threshold?.id)

  const handleSelectThreshold = () => {
    dispatch(
      setWorkplanAllFilter({
        threshold: {
          "name": "threshold_7", // required
          "threshold_type": "MUST_COLLECTED", //FULL / EMPTY / OFFLINE / SINCE_LAST_PICKUP
          "min_threshold_value": 12,
          "max_threshold_value": 21,
          // "since_last_pickup_repeat_type": "DAY", // "WEEK"/"MONTH"
          // "since_last_pickup_repeat": 1,

        },
        selectedRuleList: [{
          "id": 1,
          "created_at": "2023-07-27 07:17:40",
          "updated_at": "2023-07-27 07:17:40",
          "containers": [],
          "name": "admin",
          "created_by": null,
          "fleet_vehicles": [],
          "containers_groups": []
        },
        {
          "id": 2,
          "created_at": "2023-07-27 15:29:29",
          "updated_at": "2023-07-27 15:29:29",
          "containers": [],
          "name": "rule_01",
          "created_by": 1,
          "fleet_vehicles": [],
          "containers_groups": []
        },]
      })
    )
    setMode("view")

  }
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
          {thresholdList && thresholdList.map(threshold => (
            <Box
              width={"100%"}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
              p={"16px 0"}
              borderBottom={"1px solid #E2E2E2"}
              key={threshold?.id}
              onClick={(e) => {
                e.stopPropagation()
                handleSelectThreshold()
              }}

            >
              <ClickAwayListener onClickAway={handleClose}>
                <Box display={"flex"} alignItems={"center"} gap={"5px"}>
                  <Typography3 active={checkifSelected(threshold)}>{threshold?.name}</Typography3>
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
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                  onClick={() => {
                  }}
                  disabled={checkifSelected(threshold)}

                >
                  <Add />
                </IconButton>
                <IconButton
                  onClick={() => { }}
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                  disabled={!checkifSelected(threshold)}

                >
                  <Remove />
                </IconButton>
              </Box>
            </Box>
          ))}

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
