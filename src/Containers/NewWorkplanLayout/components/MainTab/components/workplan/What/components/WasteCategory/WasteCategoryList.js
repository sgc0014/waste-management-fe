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
import { Add, ChevronLeft, ChevronRight, Remove } from "@mui/icons-material";
import dotsSvg from "../../../../../../../../../assets/images/dots-vertical.svg";
import React from "react";
import refreshSvg from "../../../../../../../../../assets/images/refresh.svg";
import pencilSvg from "../../../../../../../../../assets/images/pencil-outline.svg";
import deleteSvg from "../../../../../../../../../assets/images/delete-outline.svg";
import clipboardSvg from "../../../../../../../../../assets/images/clipboard.svg";
import eyeOutlineSvg from "../../../../../../../../../assets/images/eye-outline.svg";
import eyeGreenSvg from "../../../../../../../../../assets/images/eyeGreen.svg";
import whiteDustbinsSvg from "../../../../../../../../../assets/images/white-dustbins.svg";
import whiteClipboardSvg from "../../../../../../../../../assets/images/white-clipboard.svg";
import whitePencilSvg from "../../../../../../../../../assets/images/white-pencil.svg";
import greenEyeSvg from "../../../../../../../../../assets/images/green-eye.svg";

import { BackButton } from "@/Components/Buttons";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteWorkplanThresholdDelete,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
const StyledBox = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer",
}));

const Typography3 = styled(
  MuiTypography,
  {}
)(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "18.72px",
  height: "40px",
  borderRadius: "40px",
  padding: "8px 17px 8px 20px",
  border: active
    ? `1px solid ${theme.palette.success.main}`
    : `1px solid black`,
  color: active ? theme.palette.success.main : "black",
}));
const WasteCategoryList = ({ handleReset, setMode, setActiveTab }) => {
  const dispatch = useDispatch();
  const { previewMode, thresholdList, selectedThresholdList } = useSelector(
    (state) => state.workplanReducer
  );

  const handleSelectThreshold = (threshold, type = null) => {
    dispatch(
      setWorkplanAllFilter({
        threshold: threshold,
        selectedRuleList: threshold?.rules,
      })
    );
    if (type) {
      setMode("add");
    } else {
      setMode("view");
    }
  };

  const handleDeleteThreshold = (threshold) => {
    dispatch(deleteWorkplanThresholdDelete(threshold));
  };

  const handleAddThresholdToWorkplan = (data) => {
    dispatch(
      setWorkplanAllFilter({
        selectedThresholdList: [...selectedThresholdList, data?.id],
      })
    );
  };
  const handleRemoveThresholdToWorkplan = (data) => {
    dispatch(
      setWorkplanAllFilter({
        selectedThresholdList: selectedThresholdList.filter(
          (el) => el !== data?.id
        ),
      })
    );
  };
  return (
    <Box className={"test"} sx={{ position: "relative" }}>
      <Box mt={"20px"}>
        <Divider />
        <Box
          m={"10px 0"}
          width={"max-content"}
          sx={{ cursor: "pointer" }}
          padding={"8px 16px 8px 22px"}
          bgcolor={"#FBFAFA"}
          border={"1px solid #DDDDDD"}
          borderRadius={"40px"}
          onClick={() => {
            setMode("Add");
            dispatch(
              setWorkplanAllFilter({
                selectedRuleList: [],
              })
            );
          }}
        >
          <Typography sx={{ whiteSpace: "noWrap" }}>
            Create New Waste Category List {">"}{" "}
          </Typography>
        </Box>

        <Divider />
        <MuiTypography
          sx={{
            whiteSpace: "noWrap",
            marginTop: "18px",
            marginLeft: "7px",
            fontWeight: 500,
          }}
        >
          Select Waste Category List(2)
        </MuiTypography>

        <Box pt={"10px"} pl={"10px"} maxHeight={"285px"} overflow={"auto"}>
          {thresholdList &&
            thresholdList.map((threshold) => (
              <SingleWasteCategory
                edit={true}
                key={threshold?.id}
                threshold={threshold}
                handleSelectThreshold={handleSelectThreshold}
                selectedThresholdList={selectedThresholdList}
                handleDeleteThreshold={handleDeleteThreshold}
                handleAddThresholdToWorkplan={handleAddThresholdToWorkplan}
                handleRemoveThresholdToWorkplan={
                  handleRemoveThresholdToWorkplan
                }
              />
            ))}

          {/* <MuiTypography fontSize={'12px'}>Description of what <br /> is the functionality of threshold </MuiTypography> */}
        </Box>
      </Box>

      {/* <Box sx={{ position: 'absolute', bottom: '2.6rem', left: '1rem' }}>
          {!previewMode && <BackButton onClick={() => setActiveTab('when')} />}
        </Box> */}
    </Box>
  );
};

export const SingleWasteCategory = ({
  edit = true,
  threshold,
  handleSelectThreshold,
  selectedThresholdList,
  key,
  handleDeleteThreshold,
  handleAddThresholdToWorkplan,
  handleRemoveThresholdToWorkplan,
}) => {
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mouseOver, setMouseOver] = React.useState(false);

  const handleClick = (event) => {
    event.stopPropagation();

    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? "transition-popper" : undefined;
  const handleClose = () => {
    setOpen(false);
  };

  const checkifSelected = (threshold) =>
    selectedThresholdList.find((el) => el === threshold?.id);

  return (
    <div key={key}>
      <Box
        width={"100%"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
        p={"16px 0"}
        borderBottom={"1px solid #E2E2E2"}
        key={threshold?.id}
        // onClick={(e) => {
        //   e.stopPropagation();
        //   handleSelectThreshold(threshold);
        // }}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          gap={"12px"}
          sx={{
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "18.72px",
            height: "40px",
            borderRadius: "40px",
            cursor: "pointer",
            padding: "8px 17px 8px 20px",
            border: checkifSelected(threshold)
              ? (theme) => `1px solid ${theme.palette.success.main}`
              : `1px solid black`,
            color: checkifSelected(threshold) ? "success.main" : "black",
          }}
          onMouseOver={() => setMouseOver(true)}
          onMouseLeave={() => setMouseOver(open ? true : false)}
        >
          <Typography>Waste Category 1</Typography>
          <Box
            sx={{
              display: mouseOver && edit ? "flex" : "none",
              alignItems: "center",
              gap: "7px",
            }}
          >
            <img src={greenEyeSvg} alt="eye" onClick={handleClick} />
            <img src={whitePencilSvg} alt="eye" />
            <img src={whiteClipboardSvg} alt="eye" />
            <img src={whiteDustbinsSvg} alt="dustbin" />
          </Box>
        </Box>
        <Box>
          <Typography>
            <ChevronLeft />
            2 Trucks
            <ChevronRight />
          </Typography>
        </Box>

        <Box display={"flex"} gap={"4px"}>
          <IconButton
            sx={{
              border: "1px solid #5E5E5E",
              width: "32px",
              height: "32px",
            }}
            onClick={() => {
              handleAddThresholdToWorkplan(threshold);
            }}
            disabled={checkifSelected(threshold)}
          >
            <Add />
          </IconButton>
          <IconButton
            onClick={() => {
              handleRemoveThresholdToWorkplan(threshold);
            }}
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
      {/* Popper */}
      <ClickAwayListener onClickAway={handleClose}>
        <Popper
          id={id}
          open={open}
          anchorEl={anchorEl}
          transition
          placement="bottom"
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
                  height: "230px",
                  overflowY: "auto",

                  "&::-webkit-scrollbar": {
                    width: "4px",
                    height: "54px",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    background: "#B5B5C3",
                    borderRadius: "5px",
                  },
                }}
              >
                <Typography sx={{ fontSize: "13px" }}>
                  View Waste Category 1
                </Typography>
                <Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {" "}
                    <ChevronLeft />
                    <Typography sx={{ display: "flex", whiteSpace: "noWrap" }}>
                      2 Trucks
                    </Typography>
                    <ChevronRight />
                  </Box>
                  <Typography sx={{ color: "#A1A5B7", marginLeft: "1rem" }}>
                    Truck a
                  </Typography>
                  <Typography sx={{ color: "#A1A5B7", marginLeft: "1rem" }}>
                    Truck b
                  </Typography>
                </Typography>
                <Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {" "}
                    <ChevronLeft />
                    <Typography>2 Trucks</Typography>
                    <ChevronRight />
                  </Box>
                  <Typography sx={{ color: "#A1A5B7", marginLeft: "1rem" }}>
                    Truck a
                  </Typography>
                  <Typography sx={{ color: "#A1A5B7", marginLeft: "1rem" }}>
                    Truck b
                  </Typography>
                </Typography>
              </Box>
            </Fade>
          )}
        </Popper>
      </ClickAwayListener>
    </div>
  );
};

export default WasteCategoryList;
