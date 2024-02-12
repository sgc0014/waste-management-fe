import { Box } from "@mui/system";
import React from "react";
import {
  ClickAwayListener,
  Divider,
  Grow,
  Typography,
  Button,
} from "@mui/material";
import Popper from "@mui/material/Popper";
import Fade from "@mui/material/Fade";
import dotsSvg from "@/assets/images/dots-vertical.svg";
import refreshSvg from "@/assets/images/refresh.svg";
import pencilSvg from "@/assets/images/pencil-outline.svg";
import deleteSvg from "@/assets/images/delete-outline.svg";
import eyeOutlineSvg from "@/assets/images/eye-outline.svg";
import { ContainedButton } from "@/Components/Buttons";
import { translate } from "@/helpers/common";
import { StyledBox, Typography3 } from ".";
import checkmarkSvg from "@/assets/images/checkmark.svg";
import { Edit } from "@mui/icons-material";
import { AddNewRoute } from ".";

export const SingleRoute = () => {
  const anchorElRouteList = React.useRef(null);
  const anchorElRouteList1 = React.useRef(null);

  const [openRouteList, setOpenRouteList] = React.useState(false);

  const handleClickRouteList = (event) => {
    setOpenRouteList(true);
  };

  const handleCloseRoute = (event) => {
    if (
      anchorElRouteList.current &&
      event &&
      anchorElRouteList.current.contains(event.target)
    ) {
      return;
    }

    setOpenRouteList(false);
  };
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [open, setOpen] = React.useState(false);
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
    <Box>
      <ClickAwayListener onClickAway={handleClose}>
        {/* popper */}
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
                  <Typography>{translate("Duplicate")}</Typography>
                </StyledBox>
                <StyledBox>
                  {" "}
                  <img src={eyeOutlineSvg} alt="icon" />{" "}
                  <Typography>V{translate("View")}</Typography>
                </StyledBox>
                <StyledBox>
                  {" "}
                  <img src={pencilSvg} alt="icon" />{" "}
                  <Typography>{translate("Edit")}</Typography>
                </StyledBox>
                <StyledBox>
                  {" "}
                  <img src={deleteSvg} alt="icon" />{" "}
                  <Typography>{translate("Delete")}</Typography>
                </StyledBox>
              </Box>
            </Fade>
          )}
        </Popper>
      </ClickAwayListener>
      <Box
        width={"100%"}
        display={"flex"}
        flexDirection={"column"}
        alignItems={"space-between"}
        p={"16px 0 "}
      >
        <Divider />
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          width={"100%"}
          gap={"5px"}
          p={"16px 0"}
        >
          <Box display={"flex"} alignItems={"center"} gap={"5px"}>
            <Typography3>Managed Route 1</Typography3>
            <img
              src={dotsSvg}
              alt="dots"
              style={{ marginLeft: "10px" }}
              aria-describedby={id}
              type="button"
              onClick={handleClick}
            />
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box display={"flex"} alignItems={"center"}>
              <Button
                ref={anchorElRouteList}
                onClick={handleClickRouteList}
                endIcon={<Edit fontSize="small" sx={{ fill: "black" }} />}
              >
                <Typography
                  sx={{
                    color: "#B5B5C3",
                    textTransform: "none",
                    display: "flex",
                  }}
                >
                  start:{" "}
                  <Typography
                    component={"span"}
                    sx={{ color: "black", display: "flex" }}
                  >
                    Address 1
                  </Typography>
                </Typography>
              </Button>
              <Button
                ref={anchorElRouteList1}
                onClick={handleClickRouteList}
                endIcon={<Edit fontSize="small" sx={{ fill: "black" }} />}
              >
                <Typography
                  sx={{
                    color: "#B5B5C3",
                    textTransform: "none",
                    display: "flex",
                  }}
                >
                  | end:{" "}
                  <Typography
                    component={"span"}
                    sx={{ color: "black", display: "flex" }}
                  >
                    Address 2
                  </Typography>
                </Typography>
              </Button>
              <ClickAwayListener onClickAway={handleCloseRoute}>
                <Popper
                  open={openRouteList}
                  anchorEl={
                    anchorElRouteList?.current ?? anchorElRouteList1?.current
                  }
                  transition
                  placement="bottom-start"
                  sx={{ zIndex: 1700 }}
                >
                  {({ TransitionProps }) => (
                    <Grow {...TransitionProps} timeout={350}>
                      <Box
                        sx={{
                          background: "#fff",
                          border: "1px solid #E1E3EA",
                          borderRadius: "6px",
                          height: "231px",
                          width: "200px",
                          overflow: "auto",
                          padding: "12px",
                          display: "flex",
                          flexDirection: "column",
                          position: "relative",
                          gap: "10px",
                          alignItems: "flex-start",
                          boxShadow: "0px 3px 6px 0px #00000029",
                          "&::-webkit-scrollbar": {
                            width: "4px",
                            height: "10px",
                          },
                          "&::-webkit-scrollbar-thumb": {
                            background: "#B5B5C3",
                            borderRadius: "5px",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            fontSize: "13px",
                            display: "flex",
                            justifyContent: "start",
                            alignItems: "center",
                            padding: "7px",
                            height: "27px",
                            width: "100%",
                            borderRadius: "6px",
                          }}
                        >
                          <Typography sx={{ color: "19AEFF" }}>
                            Address 1
                          </Typography>{" "}
                        </Box>
                        <Box
                          sx={{
                            fontSize: "13px",
                            display: "flex",
                            justifyContent: "start",
                            alignItems: "center",
                            padding: "7px",
                            height: "27px",
                            width: "100%",
                            borderRadius: "6px",
                          }}
                        >
                          <Typography sx={{ color: "19AEFF" }}>
                            Address 1
                          </Typography>{" "}
                        </Box>
                        <Box
                          sx={{
                            fontSize: "13px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            backgroundColor: "#D1EFFF",
                            padding: "7px",
                            height: "27px",
                            width: "100%",
                            borderRadius: "6px",
                          }}
                        >
                          <Typography sx={{ color: "#19AEFF" }}>
                            Address 1
                          </Typography>{" "}
                          <img src={checkmarkSvg} alt="checkmark" />
                        </Box>
                        <Box margin={"0 auto"}>
                          <ContainedButton showIcon={false}>
                            Save
                          </ContainedButton>
                        </Box>
                        <Box margin={"0 auto"}>
                          <AddNewRoute />
                        </Box>
                      </Box>
                    </Grow>
                  )}
                </Popper>
              </ClickAwayListener>
            </Box>
          </Box>

          <Box display={"flex"} gap={"4px"} alignItems={"center"}>
            <ContainedButton showIcon={false} bgColor={"#7C7C7E"}>
              Save
            </ContainedButton>
          </Box>
        </Box>
        <Divider />
      </Box>
    </Box>
  );
};
