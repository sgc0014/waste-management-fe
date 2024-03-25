import { Box, Grid, IconButton, TextField } from "@mui/material";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { setPreviewEditStatus } from "@/Redux/Action/newWorkplanAction";
import {
  executeWorkplanSave,
  fetchWorkplanPerformance,
  onSelectCurrentWorkplan,
  resetWorkplan,
  saveWorkplanSave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { translate } from "@/helpers/common";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import addTaskSvg from "@/assets/images/addTask.svg";
import arrowBigSvg from "@/assets/images/arrowBig.svg";
import calSvg from "@/assets/images/cal.svg";
import chargerSvg from "@/assets/images/charger.svg";
import clockSvg from "@/assets/images/clock.svg";
import heartSvg from "@/assets/images/heart.svg";
import logicSvg from "@/assets/images/logic.svg";
import thresholdSvg from "@/assets/images/threshold.svg";
import { ArrowBackIosNew, Close } from "@mui/icons-material";
import LayoutContainer from "@/Containers/NewWorkplanLayout";
import CustomDialog from "@/Components/CustomDialog";

const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} size={"small"} />;
})(({ theme }) => ({
  flex: "1",
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  margin: "0 auto",
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

function BootstrapDialogTitle(props) {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle
      sx={{ m: 0, p: 2, fontSize: "22px", minWidth: "464px" }}
      {...other}
    >
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: localStorage.getItem("language") === "he" ? "unset" : 8,
            left: localStorage.getItem("language") === "he" ? 8 : "unset",
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <Close />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
}

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired,
};

const StyledTypo = styled((props) => {
  const { selected, ...other } = props;
  return <Typography {...other} />;
})(({ selected, theme }) => ({
  width: "122px",
  height: "58px",
  fontSize: "14px",
  cursor: "pointer",
  display: "flex",
  color: selected ? "white" : "black",
  backgroundColor: selected ? "#5B2EBB" : "white",

  alignItems: "center",
  justifyContent: "center",
  border: "1px solid #DBDBDB",
  boxShadow: "0 0 0 1px rgb(0 0 0 / 4%), 0 2px 8px rgb(0 0 0 / 15%)",
}));
const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  // "&:not(:last-child)": {
  //   borderBottom: 0,
  // },
  "&:before": {
    display: "none",
  },
  boxShadow: "none",
  backgroundColor: "none",
}));

const AccordionSummary = styled((props) => <MuiAccordionSummary {...props} />)(
  ({ theme }) => ({
    borderBottom: "1px solid lightgray",
    backgroundColor: "none",
    boxShadow: "none",
    // backgroundColor:
    //   theme.palette.mode === "dark"
    //     ? "rgba(255, 255, 255, .05)"
    //     : "rgba(0, 0, 0, .03)",
    flexDirection: "row-reverse",
    "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
      transform: "rotate(90deg)",
    },
    "& .MuiAccordionSummary-content": {
      marginLeft: theme.spacing(1),
    },
    "&:after": {
      content: '""',
      display: "block",
      width: "90px",
      backgroundColor: "grey",
      height: "2px",
      position: "absolute",
      left:localStorage.getItem('language') === 'he' ? 'unset': "0",
      right:localStorage.getItem('language') === 'he' ? '0': "unset",
      bottom: "0",
    },
  })
);

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
}));

function PreviewWorkplan() {
  const [open, setOpen] = React.useState(false);
  const [enable, setEnable] = React.useState(false);
  const [expand, setExpand] = React.useState(null);

  const [openExecute, setOpenExecute] = useState(false);
  const [openWarning, setOpenWarning] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  let { id } = useParams();

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const { editWorkplan, previewMode, workplanName, FromInteractivePage } =
    useSelector((state) => state.workplanReducer);

  const { expandStatus } = useSelector((state) => state.newWorkplanReducer);
  console.log("editWorkplan", editWorkplan);
  const [expanded, setExpanded] = React.useState(["panel1"]);
  const [wpName, setWPName] = useState(workplanName);

  useEffect(() => {
    if (!!workplanName.length) {
      setWPName(workplanName);
    } else {
      setWPName("");
    }
  }, [workplanName]);

  const handleChange = (panel) => (event, newExpanded) => {
    console.log("handleChange", panel, newExpanded);
    setExpanded(newExpanded ? panel : false);
  };

  const setPanel = (newValue) => {
    console.log("expanded", expanded, newValue);
    if (expanded.includes(newValue)) {
      setExpanded((prev) => prev.filter((el) => el !== newValue));
    } else {
      setExpanded((prev) => [...prev, newValue]);
    }
  };

  const handleEdit = (value) => {
    setEnable((prev) => !prev);
    setExpand(value);
  };
  // const handleClickAway = (event) => {
  //   console.log("eee", event.target);
  //   if (event && event.target.localName === "body") {
  //     return;
  //   }
  //   if (event && event.target.id === "maintab") {
  //     return;
  //   }

  //   console.log("eee");
  //   if (expand !== null && enable === true) {
  //     setExpand(null);
  //     setTimeout(() => {
  //       setEnable(false);
  //     }, 200);
  //   }
  // };

  React.useEffect(() => {
    dispatch(setPreviewEditStatus({ enable, expand }));
  }, [expand, enable]);

  React.useEffect(() => {
    if (expandStatus === false) {
      setEnable(false);
    }
  }, [expandStatus]);

  const { selectedZone, selectedCity } = useSelector(
    (state) => state.workplanReducer
  );

  React.useEffect(() => {
    if (id && id !== "new") {
      dispatch(onSelectCurrentWorkplan({ id: id }, true));
    }
    dispatch(
      setWorkplanAllFilter({
        previewMode: true,
        editWorkplanPressed: false,
      })
    );
  }, [id]);

  const {
    start_date,
    start_time,
    repeat,
    period,
    day_week_month,
    thresholdList,
    target,
    selectedThresholdList,
    selectedDriver,
    selectedVechile,
    loading,
    selectedRegion,
    selectedSite,
    end_date,
    selectWorkplanForEditLoading,
    editWorkplanPressed,
  } = useSelector((state) => state.workplanReducer);

  const saveWorkplanStart = () => {
    dispatch(
      setWorkplanAllFilter({
        workplanName: wpName,
      })
    );
    dispatch(
      saveWorkplanSave(() => {
        if (!editWorkplan) {
          navigate("/newWorkplan");
          dispatch(
            setWorkplanAllFilter({
              previewMode: false,
            })
          );
        }

        handleClose();
        toast.success(
          editWorkplan
            ? "Workplan edited successfully"
            : "Workplan created successfully"
        );
      })
    );
  };
  const saveWorkplanAndExecuteStart = () => {
    dispatch(
      setWorkplanAllFilter({
        workplanName: wpName,
      })
    );
    dispatch(
      saveWorkplanSave(() => {
        handleClose();
        toast.success(
          editWorkplan
            ? "Workplan edited successfully"
            : "Workplan created successfully"
        );
        dispatch(executeWorkplanSave(editWorkplan));
      })
    );
  };

  const { stateActiveTasks } = target;

  const handleClosePreview = () => {
    if (FromInteractivePage) {
      dispatch(resetWorkplan());
      dispatch(
        setWorkplanAllFilter({
          previewMode: false,
          editWorkplan: null,
        })
      );

      navigate("/interactivemap");
    } else {
      dispatch(
        setWorkplanAllFilter({
          selectWorkplanLoading: true,
        })
      );
      dispatch(onSelectCurrentWorkplan({ id: id }, false));
      dispatch(fetchWorkplanPerformance());

      dispatch(
        setWorkplanAllFilter({
          previewMode: false,
          editWorkplan: null,
        })
      );
      dispatch(resetWorkplan());

      navigate("/newWorkplan");
    }
    setOpenWarning(false);
  };

  const handleCloseExecuteModal = (e) => {
    e?.stopPropagation();

    setOpenExecute(false);
  };

  const handleConfirmExecute = () => {
    dispatch(executeWorkplanSave(editWorkplan));
    setOpenExecute(false);
  };
  const handleCloseWarningModal = (e) => {
    e?.stopPropagation();

    setOpenWarning(false);
  };

  return (
    <div>
      <LayoutContainer>
        <>
          <CustomDialog
            onClose={handleCloseExecuteModal}
            open={openExecute}
            onConfirm={handleConfirmExecute}
            title={translate("Are you sure you want to execute the workplan?")}
          />
          <CustomDialog
            onClose={handleCloseWarningModal}
            open={openWarning}
            onConfirm={handleClosePreview}
            title={translate(
              "Are you sure you want to go back? Any changes made will be discarded."
            )}
          />
          <Box
            sx={{
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              padding: "24px 32px",
              width: "1143px",

              margin: "3rem auto",
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: "30px",
                alignItems: "baseline",
                justifyContent: "flex-start",
              }}
            >
              <Box
                // mt={"48px"}
                cursor={"pointer"}
                display={"flex"}
                alignItems={"flex-start"}
              >
                <IconButton
                  disableRipple
                  onClick={() => {
                    setOpenWarning(true);
                  }}
                >
                  <ArrowBackIosNew sx={{ width: "16px" }} fontSize="small" />
                </IconButton>
                <>
                  <Typography sx={{ fontSize: "24px" }}>
                    {translate("Preview Workplan")}
                    {/* <IconButton onClick={handleClickOpen}>
                <Typography
                  color="primary"
                  sx={{ fontSize: "15px", textAlign: "left" }}
                >
                  {workplanName ?? translate("Workplan Name")}
                  <img
                    src={editProfileSvg}
                    alt="edit profile"
                    style={{
                      marginlLeft: "30px",
                      height: "13px",
                      weight: "13px",
                    }}
                  />
                </Typography>
              </IconButton> */}
                    <Box></Box>
                  </Typography>
                </>
              </Box>
              {console.log("expanded", expanded)}
              <Box sx={{ display: "flex" }}>
                <StyledTypo
                  sx={
                    localStorage.getItem("language") === "he"
                      ? {
                          borderTopRightRadius: "30px 30px",
                          borderBottomRightRadius: "30px 30px",
                        }
                      : {
                          borderTopLeftRadius: "30px 30px",
                          borderBottomLeftRadius: "30px 30px",
                        }
                  }
                  onClick={() => setPanel("panel1")}
                  selected={expanded.includes("panel1") ? true : false}
                >
                  {translate("Where")}
                </StyledTypo>
                <StyledTypo
                  sx={{}}
                  onClick={() => setPanel("panel2")}
                  selected={expanded.includes("panel2") ? true : false}
                >
                  {translate("When")}
                </StyledTypo>
                <StyledTypo
                  sx={{}}
                  onClick={() => setPanel("panel3")}
                  selected={expanded.includes("panel3") ? true : false}
                >
                  {translate("What")}
                </StyledTypo>
                <StyledTypo
                  sx={
                    localStorage.getItem("language") === "he"
                      ? {
                          borderTopLeftRadius: "30px 30px",
                          borderBottomLeftRadius: "30px 30px",
                        }
                      : {
                          borderTopRightRadius: "30px 30px",
                          borderBottomRightRadius: "30px 30px",
                        }
                  }
                  onClick={() => setPanel("panel4")}
                  selected={expanded.includes("panel4") ? true : false}
                >
                  {translate("Whom")}
                </StyledTypo>
              </Box>
            </Box>

            <Box sx={{ marginTop: "27px" }}>
              <Accordion
                expanded={expanded.includes("panel1")}
                onChange={() => setPanel("panel1")}
              >
                <AccordionSummary
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <Typography>{translate("Where")}</Typography>
                  <Typography
                    sx={{
                      marginLeft: localStorage.getItem('language') === 'he' ?'unset' : "auto",
                      marginRight: localStorage.getItem('language') === 'he' ?'auto' : "unset",

                      fontSize: "15px",
                    }}
                  >
                    <img src={calSvg} alt="calendar" />
                    {translate("Last Execution")} :
                    {editWorkplan?.last_executed
                      ? moment(editWorkplan?.last_executed).format("LLLL")
                      : "-"}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid
                    container
                    sx={{
                      textAlign:
                        localStorage.getItem("language") === "he"
                          ? "right"
                          : "left",
                    }}
                  >
                    <Grid
                      item
                      sx={{
                        margin: "1rem ",
                        gap: "1.3rem",
                        display: "flex",
                        flexDirection: "column",
                      }}
                      xs={5}
                    >
                      <Box>
                        <Typography
                          sx={{ fontSize: "15px", marginBottom: "7px" }}
                        >
                          {translate("Cities")}{" "}
                          <span style={{ fontSize: "11px" }}>
                            {selectedCity &&
                              selectedCity?.length +
                                " " +
                                translate("selected")}
                          </span>
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "14px",
                            color: "lightgray",
                            marignLeft: "7px",
                          }}
                        >
                          {selectedCity &&
                            selectedCity.length &&
                            selectedCity.join(", ")}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography
                          sx={{ fontSize: "15px", marginBottom: "7px" }}
                        >
                          {translate("Zones")}{" "}
                          <span style={{ fontSize: "11px" }}>
                            (
                            {selectedZone &&
                              selectedZone?.length +
                                " " +
                                translate("selected")}
                            )
                          </span>
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "14px",
                            color: "lightgray",
                            marignLeft: "7px",
                          }}
                        >
                          {selectedZone &&
                            selectedZone.length &&
                            selectedZone
                              ?.map((el) =>
                                typeof el === "object" ? el?.name : el
                              )
                              .join(", ")}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography
                          sx={{ fontSize: "15px", marginBottom: "7px" }}
                        >
                          {translate("Sites")}{" "}
                          <span style={{ fontSize: "11px" }}>
                            (
                            {selectedSite &&
                              selectedSite?.length +
                                " " +
                                translate("selected")}
                            )
                          </span>
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "14px",
                            color: "lightgray",
                            marignLeft: "7px",
                          }}
                        >
                          {selectedSite &&
                            selectedSite.length &&
                            selectedSite
                              ?.map((el) =>
                                typeof el === "object" ? el?.name : el
                              )
                              .join(", ")}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography
                          sx={{ fontSize: "15px", marginBottom: "7px" }}
                        >
                          {translate("Region")}{" "}
                          <span style={{ fontSize: "11px" }}>
                            (
                            {selectedRegion &&
                              selectedRegion?.length +
                                " " +
                                translate("selected")}
                            )
                          </span>
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "14px",
                            color: "lightgray",
                            marignLeft: "7px",
                          }}
                        >
                          {selectedRegion &&
                            selectedRegion.length &&
                            selectedRegion
                              ?.map((el) =>
                                typeof el === "object" ? el?.name : el
                              )
                              .join(", ")}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item margin={"1rem"} xs={5}>
                      <Typography
                        sx={{
                          textDecoration: "underline",
                          cursor: "pointer",
                        }}
                        onClick={() => handleEdit("where")}
                      >
                        {translate("Edit")}
                      </Typography>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded.includes("panel2")}
                onChange={() => setPanel("panel2")}
              >
                <AccordionSummary
                  aria-controls="panel2d-content"
                  id="panel2d-header"
                >
                  <Typography>{translate("When")}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid
                    container
                    sx={{
                      textAlign:
                        localStorage.getItem("language") === "he"
                          ? "right"
                          : "left",
                    }}
                  >
                    <Grid
                      item
                      sx={{
                        margin: "1rem ",
                        gap: "1.3rem",
                        display: "flex",
                        flexDirection: "column",
                      }}
                      xs={5}
                    >
                      {repeat !== "INSTANT" ? (
                        <>
                          <Box>
                            <Typography
                              sx={{ fontSize: "15px", marginBottom: "7px" }}
                            >
                              <img
                                src={clockSvg}
                                alt="clock"
                                style={{ marginRight: "7px" }}
                              />{" "}
                              {translate("Schedule Info")}{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                color: "lightgray",
                                marignLeft: "7px",
                              }}
                            >
                              {repeat === "DAY"
                                ? translate("Daily") +
                                  " " +
                                  `${start_time?.hours}:${start_time?.minutes} ${start_time?.type}`
                                : repeat === "WEEK"
                                ? translate("Weekly") +
                                  " " +
                                  (day_week_month && !!day_week_month.length
                                    ? day_week_month.map(el => translate(el)).join(", ")
                                    : "") +
                                  " " +
                                  `${start_time?.hours}:${start_time?.minutes} ${start_time?.type}`
                                : repeat === "INSTANT"
                                ? translate("Instant")
                                : "-"}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{ fontSize: "15px", marginBottom: "7px" }}
                            >
                              <img
                                src={clockSvg}
                                alt="clock"
                                style={{ marginRight: "7px" }}
                              />{" "}
                              {translate("Working Start Day")}{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                color: "lightgray",
                                marignLeft: "7px",
                              }}
                            >
                              {start_date &&
                                moment(start_date).format(
                                  "dddd, DD MMM YYYY"
                                )}{" "}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography
                              sx={{ fontSize: "15px", marginBottom: "7px" }}
                            >
                              <img
                                src={clockSvg}
                                alt="clock"
                                style={{ marginRight: "7px" }}
                              />{" "}
                              {translate("Working End Day")}{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                color: "lightgray",
                                marignLeft: "7px",
                              }}
                            >
                              {end_date &&
                                moment(end_date).format(
                                  "dddd, DD MMM YYYY"
                                )}{" "}
                            </Typography>
                          </Box>
                        </>
                      ) : (
                        <Box>
                          <Typography
                            sx={{ fontSize: "15px", marginBottom: "7px" }}
                          >
                            <img
                              src={clockSvg}
                              alt="clock"
                              style={{ marginRight: "7px" }}
                            />{" "}
                            {translate("Instant Mode")}{" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "14px",
                              color: "lightgray",
                              marignLeft: "7px",
                            }}
                          ></Typography>
                        </Box>
                      )}
                    </Grid>
                    <Grid item margin={"1rem"} xs={5}>
                      <Typography
                        sx={{
                          textDecoration: "underline",
                          cursor: "pointer",
                        }}
                        onClick={() => handleEdit("when")}
                      >
                        {translate("Edit")}
                      </Typography>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded.includes("panel3")}
                onChange={() => setPanel("panel3")}
              >
                <AccordionSummary
                  aria-controls="panel3d-content"
                  id="panel3d-header"
                >
                  <Typography>{translate("What")}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container>
                    <Grid item container xs={6}>
                      <Grid
                        item
                        container
                        xs={5}
                        flexDirection={"column"}
                        sx={{ alignItems: "flex-start" }}
                      >
                        <Typography>
                          {" "}
                          <img
                            src={thresholdSvg}
                            alt="clock"
                            style={{ marginRight: "7px" }}
                          />
                          {translate("Waste Category")}
                        </Typography>
                        <Box>
                          {thresholdList &&
                            thresholdList?.map((threshold) => (
                              <Box
                                sx={{
                                  margin: "1.3rem !important",

                                  textAlign:
                                    localStorage.getItem("language") === "he"
                                      ? "right"
                                      : "left",
                                }}
                              >
                                {/* <Typography
                            sx={{
                              fontSize: "15px",
                              marginBottom: "7px",
                            }}
                          >
                            <img
                              src={arrowBigSvg}
                              alt="clock"
                              style={{
                                marginRight: "7px",
                                textAlign: "left",
                              }}
                            />{" "}
                            {threshold?.rules[0]?.name}
                          </Typography> */}
                                {threshold?.rules?.map((el, index) => {
                                  return (
                                    <>
                                      <Typography
                                        sx={{
                                          fontSize: "15px",
                                          marginBottom: "7px",
                                        }}
                                      >
                                        <img
                                          src={arrowBigSvg}
                                          alt="clock"
                                          style={{
                                            marginRight: "7px",

                                            textAlign:
                                              localStorage.getItem(
                                                "language"
                                              ) === "he"
                                                ? "right"
                                                : "left",
                                          }}
                                        />{" "}
                                        {threshold?.rules[index]?.name}
                                      </Typography>
                                      {threshold?.rules[index]?.containers &&
                                        threshold?.rules[index]?.containers
                                          ?.length > 0 && (
                                          <li>
                                            {threshold?.rules[
                                              index
                                            ]?.containers?.map(
                                              (el) => `${el?.name}, `
                                            )}
                                          </li>
                                        )}{" "}
                                      {threshold?.rules[index]
                                        ?.container_groups &&
                                        threshold?.rules[index]
                                          ?.container_groups?.length > 0 && (
                                          <li>
                                            {threshold?.rules[
                                              index
                                            ]?.container_groups?.map(
                                              (el) => `${el?.name}, `
                                            )}
                                          </li>
                                        )}{" "}
                                      {threshold?.rules[index]
                                        ?.container_sites &&
                                        threshold?.rules[index]?.container_sites
                                          ?.length > 0 && (
                                          <li>
                                            {threshold?.rules[
                                              index
                                            ]?.container_sites?.map(
                                              (el) => `${el?.name}, `
                                            )}
                                          </li>
                                        )}{" "}
                                      {threshold?.rules[index]
                                        ?.regular_bin_vehicles &&
                                        threshold?.rules[index]
                                          ?.regular_bin_vehicles?.length >
                                          0 && (
                                          <li>
                                            {threshold?.rules[
                                              index
                                            ]?.regular_bin_vehicles?.map(
                                              (el) => `${el?.name}, `
                                            )}
                                          </li>
                                        )}{" "}
                                      {threshold?.rules[index]
                                        ?.larger_container_vehicles &&
                                        threshold?.rules[index]
                                          ?.larger_container_vehicles?.length >
                                          0 && (
                                          <li>
                                            {threshold?.rules[
                                              index
                                            ]?.larger_container_vehicles?.map(
                                              (el) => `${el?.name}, `
                                            )}
                                          </li>
                                        )}{" "}
                                    </>
                                  );
                                })}
                              </Box>
                            ))}
                        </Box>
                      </Grid>
                      <Grid item margin={"1rem"} xs={5}>
                        <Typography
                          sx={{
                            textDecoration: "underline",
                            cursor: "pointer",
                            textAlign:
                              localStorage.getItem("language") === "he"
                                ? "left"
                                : "right",
                          }}
                          onClick={() => {
                            handleEdit("what");
                            dispatch(
                              setWorkplanAllFilter({
                                thresholdTab: 0,
                              })
                            );
                          }}
                        >
                          {translate("Edit")}
                        </Typography>
                      </Grid>
                    </Grid>
                    <Grid item container xs={6}>
                      <Grid
                        item
                        container
                        xs={5}
                        flexDirection={"column"}
                        sx={{ alignItems: "flex-start" }}
                      >
                        <Typography>
                          {" "}
                          <img
                            src={thresholdSvg}
                            alt="clock"
                            style={{ marginRight: "7px" }}
                          />
                          {translate("Collection Reason")}
                        </Typography>
                        <Box>
                          {thresholdList &&
                            thresholdList?.map((threshold) => (
                              <Box
                                sx={{
                                  margin: "1.3rem !important",
                                  textAlign:
                                    localStorage.getItem("language") === "he"
                                      ? "right"
                                      : "left",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "15px",
                                    marginBottom: "7px",
                                  }}
                                >
                                  <img
                                    src={arrowBigSvg}
                                    alt="clock"
                                    style={{
                                      marginRight: "7px",
                                      textAlign:
                                        localStorage.getItem("language") ===
                                        "he"
                                          ? "right"
                                          : "left",
                                    }}
                                  />{" "}
                                  {threshold?.name}
                                </Typography>

                                <Typography
                                  sx={{
                                    fontSize: "14px",
                                    color: "lightgray",
                                    marignLeft: "14px",
                                    textAlign:
                                      localStorage.getItem("language") === "he"
                                        ? "right"
                                        : "left",
                                  }}
                                >
                                  <li>
                                    {threshold?.threshold_type}{" "}
                                    {translate("Container")}{" "}
                                    {`${threshold?.thresholdValue}`}
                                  </li>
                                </Typography>
                              </Box>
                            ))}
                        </Box>
                      </Grid>
                      <Grid item margin={"1rem"} xs={5}>
                        <Typography
                          sx={{
                            textDecoration: "underline",
                            cursor: "pointer",
                            textAlign:
                              localStorage.getItem("language") === "he"
                                ? "left"
                                : "right",
                          }}
                          onClick={() => {
                            handleEdit("what");
                            dispatch(
                              setWorkplanAllFilter({
                                thresholdTab: 1,
                              })
                            );
                          }}
                        >
                          {translate("Edit")}
                        </Typography>
                      </Grid>
                    </Grid>

                    <Grid item container xs={6}>
                      <Grid
                        container
                        sx={{
                          textAlign:
                            localStorage.getItem("language") === "he"
                              ? "right"
                              : "left",
                        }}
                      >
                        <Grid
                          item
                          sx={{
                            margin: "1rem ",
                            gap: "1.3rem",
                            display: "flex",
                            flexDirection: "column",
                          }}
                          xs={5}
                        >
                          <Box>
                            <Typography
                              sx={{ fontSize: "15px", marginBottom: "7px" }}
                            >
                              <img
                                src={logicSvg}
                                alt="clock"
                                style={{ marginRight: "7px" }}
                              />{" "}
                              {translate("Logic")}{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                color: "lightgray",
                                marignLeft: "7px",
                              }}
                            >
                              <li>{translate("Fastest Route")}</li>
                              {/* <li>Managed Route 1</li>
                        <ul
                          style={{
                            color: "lightgrey",
                            listStyle: "none",
                          }}
                        >
                          Start:Address 1 | End:Address2
                        </ul>

                        <li>{translate("Priority")}</li>
                        <ul style={{ listStyle: "none" }}>
                          <li>High: FULL</li>
                          <li>Medium: MUST</li>
                          <li>Moderate: OFFLINE</li>
                          <li>Low: SINCE LAST PICKUP</li>
                        </ul>

                        <li style={{ marginTop: "1rem" }}>
                          {translate("Limitation")}
                        </li>
                        <ul style={{}}>
                          <li>Truck Weight: Max 30Tn</li>
                          <li>Container Fullness: Above 30Tn</li>
                        </ul> */}
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item margin={"1rem"} xs={5}>
                          <Typography
                            sx={{
                              textDecoration: "underline",
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              handleEdit("what");
                              dispatch(
                                setWorkplanAllFilter({
                                  thresholdTab: 2,
                                })
                              );
                            }}
                          >
                            {translate("Edit")}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Grid>

                    <Grid item container xs={6}>
                      <Grid
                        item
                        container
                        xs={5}
                        sx={{
                          flexDirection: "column",
                          textAlign:
                            localStorage.getItem("language") === "he"
                              ? "right"
                              : "left",
                        }}
                      >
                        <Typography>
                          {" "}
                          <img
                            src={logicSvg}
                            alt="clock"
                            style={{ marginRight: "7px" }}
                          />
                          {translate("Target")}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "14px",
                            color: "lightgray",
                            margin: "1.3rem",
                          }}
                        >
                          {Object.entries(target)
                            ?.filter((el) => stateActiveTasks?.includes(el[0]))
                            ?.map((el) => (
                              <li>
                                {console.log("el", el)}
                                {translate('Collected Containers Number')}:
                                <span style={{ color: "lightgrey" }}>
                                  {el[1][1]}
                                </span>
                              </li>
                            ))}
                        </Typography>
                      </Grid>

                      <Grid item margin={"1rem"} xs={5}>
                        <Typography
                          sx={{
                            textDecoration: "underline",
                            cursor: "pointer",
                            textAlign:
                              localStorage.getItem("language") === "he"
                                ? "left"
                                : "right",
                          }}
                          onClick={() => {
                            handleEdit("what");
                            dispatch(
                              setWorkplanAllFilter({
                                thresholdTab: 3,
                              })
                            );
                          }}
                        >
                          {translate("Edit")}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
              <Accordion
                expanded={expanded.includes("panel4")}
                onChange={() => setPanel("panel4")}
              >
                <AccordionSummary
                  aria-controls="panel4d-content"
                  id="panel4d-header"
                >
                  <Typography>{translate("Whom")}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid
                    container
                    sx={{
                      textAlign:
                        localStorage.getItem("language") === "he"
                          ? "right"
                          : "left",
                    }}
                    xs={12}
                  >
                    <Grid
                      item
                      container
                      xs={6}
                      sx={{
                        textAlign:
                          localStorage.getItem("language") === "he"
                            ? "right"
                            : "left",
                      }}
                    >
                      <Grid
                        item
                        sx={{
                          margin: "1rem ",
                          gap: "1.3rem",
                          display: "flex",
                          flexDirection: "column",
                        }}
                        xs={5}
                      >
                        <Box>
                          <Typography
                            sx={{ fontSize: "15px", marginBottom: "7px" }}
                          >
                            <img
                              src={clockSvg}
                              alt="clock"
                              style={{ marginRight: "7px" }}
                            />{" "}
                            {translate("Assign to Driver")} (8)
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "14px",
                              color: "lightgray",
                              margin: "1rem",
                              border: "1px solid lightgray",
                              borderRadius: "10px",
                              padding: ".7rem",
                              height: "100px",
                              width: "200px",
                              overflowY: "auto",
                              "&::-webkit-scrollbar": {
                                width: "4px",
                                height: "5px",
                              },
                              "&::-webkit-scrollbar-track": {
                                background: "transparent",
                              },
                              "&::-webkit-scrollbar-thumb": {
                                background: "lightgray",
                                borderRadius: "4px",
                              },
                            }}
                          >
                            <ul
                              style={{
                                listStyle: "none",
                                color: "lightgrey",
                              }}
                            >
                              {selectedDriver?.map((el) => (
                                <li>{el?.name}</li>
                              ))}
                            </ul>
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item margin={"1rem"} xs={5}>
                        <Typography
                          sx={{
                            textDecoration: "underline",
                            cursor: "pointer",
                            textAlign:
                              localStorage.getItem("language") === "he"
                                ? "left"
                                : "right",
                          }}
                          onClick={() => {
                            handleEdit("whom");
                            dispatch(
                              setWorkplanAllFilter({
                                thresholdTab: 0,
                              })
                            );
                          }}
                        >
                          {translate("Edit")}
                        </Typography>
                      </Grid>
                    </Grid>
                    <Grid
                      item
                      container
                      xs={6}
                      sx={{
                        textAlign:
                          localStorage.getItem("language") === "he"
                            ? "right"
                            : "left",
                      }}
                    >
                      <Grid
                        item
                        sx={{
                          margin: "1rem ",
                          gap: "1.3rem",
                          display: "flex",
                          flexDirection: "column",
                        }}
                        xs={5}
                      >
                        <Box>
                          <Typography
                            sx={{ fontSize: "15px", marginBottom: "7px" }}
                          >
                            <img
                              src={clockSvg}
                              alt="clock"
                              style={{ marginRight: "7px" }}
                            />{" "}
                            {translate("Assign to Vehicle")} (8){" "}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "14px",
                              color: "lightgray",
                              margin: "1rem",
                              border: "1px solid lightgray",
                              borderRadius: "10px",
                              height: "100px",
                              width: "200px",
                              padding: "15px 0 0",
                              overflowY: "auto",
                              "&::-webkit-scrollbar": {
                                width: "4px",
                                height: "5px",
                              },
                              "&::-webkit-scrollbar-track": {
                                background: "transparent",
                              },
                              "&::-webkit-scrollbar-thumb": {
                                background: "lightgray",
                                borderRadius: "4px",
                              },
                            }}
                          >
                            <ul
                              style={{
                                listStyle: "none",
                                color: "lightgrey",
                              }}
                            >
                              {selectedVechile?.map((el) => (
                                <li>{el?.name}</li>
                              ))}
                            </ul>
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item margin={"1rem"} xs={5}>
                        <Typography
                          sx={{
                            textDecoration: "underline",
                            cursor: "pointer",
                            textAlign:
                              localStorage.getItem("language") === "he"
                                ? "left"
                                : "right",
                          }}
                          onClick={() => {
                            handleEdit("whom");
                            dispatch(
                              setWorkplanAllFilter({
                                thresholdTab: 1,
                              })
                            );
                          }}
                        >
                          {translate("Edit")}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                margin: "4rem 0 0 0",
              }}
            >
              <Box
                onClick={() => {
                  if (!editWorkplanPressed) {
                    setOpenWarning(true);
                  } else {
                    handleClosePreview();
                  }
                }}
              >
                <Typography
                  sx={{
                    height: "40px",
                    borderRadius: "40px",
                    padding: "8px 16px 8px 8px",
                    backgroundColor: "#DDDDDD",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    direction: "ltr",
                  }}
                >
                  <IconButton disableRipple>
                    <ArrowBackIosNewIcon style={{ width: "12px" }} />
                  </IconButton>
                  {!editWorkplanPressed
                    ? translate("Cancel")
                    : translate("Back to List")}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Typography
                  sx={{
                    height: "40px",
                    borderRadius: "40px",
                    padding: "8px 16px 8px 21px",
                    backgroundColor: true ? "#41C76D" : "black",
                    cursor: "pointer",
                    color: "white",
                  }}
                  onClick={handleClickOpen}
                  disabled={selectWorkplanForEditLoading}
                >
                  {" "}
                  {true && (
                    <img
                      src={heartSvg}
                      alt="heart"
                      style={{ marginRight: "5px" }}
                    />
                  )}
                  {true
                    ? translate("Save to My List")
                    : translate("Delete Workplan")}
                </Typography>
                <Typography
                  sx={{
                    height: "40px",
                    borderRadius: "40px",
                    padding: "8px 16px 8px 21px",
                    backgroundColor: !editWorkplan ? "#F0EBFB" : "#7239EA",

                    cursor: !editWorkplan ? "not-allowed" : "pointer",
                    pointerEvents: !editWorkplan ? "none" : "auto",
                    color: "white",
                  }}
                  onClick={() => {
                    setOpenExecute(true);
                  }}
                >
                  {" "}
                  <img src={chargerSvg} alt="charger" />
                  {translate("Execute Now")}
                </Typography>
                {editWorkplan && (
                  <Typography
                    sx={{
                      height: "40px",
                      borderRadius: "40px",
                      padding: "8px 16px 8px 21px",
                      backgroundColor: !editWorkplan ? "#F0EBFB" : "#7239EA",

                      cursor: !editWorkplan ? "not-allowed" : "pointer",
                      pointerEvents: !editWorkplan ? "none" : "auto",
                      color: "white",
                    }}
                    onClick={() => {
                      saveWorkplanAndExecuteStart();
                    }}
                  >
                    {" "}
                    {translate("Save and Execute Now")}
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>

          {/* Modal */}
          <div>
            <BootstrapDialog
              onClose={handleClose}
              aria-labelledby="customized-dialog-title"
              open={open}
              style={{
                direction:
                  localStorage.getItem("language") === "he" ? "rtl" : "ltr",
              }}
            >
              <BootstrapDialogTitle
                id="customized-dialog-title"
                onClose={handleClose}
              >
                {editWorkplan
                  ? translate("Save Workplan")
                  : translate("Add Workplan to list")}
              </BootstrapDialogTitle>
              <DialogContent
                style={{
                  direction:
                    localStorage.getItem("language") === "he" ? "rtl" : "ltr",
                }}
                dividers
              >
                <Typography sx={{ fontSize: "14px", margin: "1rem 0" }}>
                  {" "}
                  {translate("Workplan Name")}
                </Typography>

                {true ? (
                  <Box sx={{ display: "flex", gap: "1rem" }}>
                    <StyledTextField
                      placeholder={translate("Workplan")}
                      value={wpName}
                      onChange={(e) => setWPName(e.target.value)}
                      sx={{ flex: "1" }}
                    ></StyledTextField>
                    <button
                      className="btn btn-success"
                      autoFocus
                      disabled={loading}
                      cursor={loading ? "not-allowed" : "pointer"}
                      style={{
                        padding: "0 1.3rem",
                        backgroundColor: "#41C76D",
                        color: "white",
                      }}
                      onClick={() => saveWorkplanStart()}
                    >
                      {editWorkplan ? translate("Save") : translate("Add")}
                    </button>
                  </Box>
                ) : (
                  <button
                    className="btn btn-success"
                    autoFocus
                    style={{ backgroundColor: "#41C76D" }}
                  >
                    <img
                      src={addTaskSvg}
                      alt="add task"
                      style={{ marginRight: "5px" }}
                    />{" "}
                    Workplan 1 Added
                  </button>
                )}
              </DialogContent>
            </BootstrapDialog>
          </div>
        </>
      </LayoutContainer>
    </div>
  );
}

export default PreviewWorkplan;
