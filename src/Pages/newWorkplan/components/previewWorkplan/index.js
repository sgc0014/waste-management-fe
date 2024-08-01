import {
  Box,
  Button,
  FormControlLabel,
  FormGroup,
  Grid,
  IconButton,
  InputAdornment,
  Popover,
  Switch,
  Tab,
  Tabs,
  TextField,
} from "@mui/material";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import CustomDialog from "@/Components/CustomDialog";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import LayoutContainer from "@/Containers/WorkplanNewLayout";
import { setPreviewEditStatus } from "@/Redux/Action/newWorkplanAction";
import {
  executeWorkplanSave,
  fetchWorkplan,
  fetchWorkplanPerformance,
  onSelectCurrentWorkplan,
  resetWorkplan,
  saveWorkplanSave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import addTaskSvg from "@/assets/images/addTask.svg";
import calSvg from "@/assets/images/cal.svg";
import chargerSvg from "@/assets/images/charger.svg";
import clockSvg from "@/assets/images/clock.svg";
import heartSvg from "@/assets/images/heart.svg";
import listIcon from "@/assets/images/listIcon.svg";
import { translate } from "@/helpers/common";
import {
  ArrowBackIosNew,
  ArrowForwardIos,
  Close,
  KeyboardArrowRight,
  Search,
} from "@mui/icons-material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { isArray } from "lodash";
import moment from "moment";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import PolicyTab from "./components/PolicyTab";
import { containsForbiddenSymbols } from "@/Helper";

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
      backgroundColor: "#25213B",
      height: "2px",
      position: "absolute",
      left: "0",
      bottom: "0",
    },
  })
);

const AntTabs = styled(Tabs)({
  borderBottom: "1px solid #25213B",
  "& .MuiTabs-indicator": {
    backgroundColor: "#25213B",
    height: "1px",
  },
});
const AntTab = styled((props) => <Tab disableRipple {...props} />)(
  ({ theme }) => ({
    "&.Mui-selected": {
      color: "#25213B",
    },
  })
);

const AccordionSummary1 = styled((props) => <MuiAccordionSummary {...props} />)(
  ({ theme }) => ({
    borderBottom: "none",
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
  const { Vehicles } = useSelector((state) => state.fleetReducer);
  const { driverList } = useSelector((state) => state.workplanReducer);
  const [open1, setOpen1] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [enable, setEnable] = React.useState(false);
  const [expand, setExpand] = React.useState(null);

  const [openExecute, setOpenExecute] = useState(false);
  const [openWarning, setOpenWarning] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  let { id } = useParams();

  const handleClickSaveExecuteModal = () => {
    setOpen1(true);
  };
  const handleCloseSaveExecuteModal = () => {
    setOpen1(false);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const {
    editWorkplan,
    previewMode,
    workplanName,
    FromInteractivePage,
    wasteOrigin,
    dashboardType,
    dynamicUpdate,
  } = useSelector((state) => state.workplanReducer);

  const { expandStatus } = useSelector((state) => state.newWorkplanReducer);
  console.log("editWorkplan", editWorkplan);
  const [expanded, setExpanded] = React.useState([
    "panel1",
    "panel2",
    "panel3",
  ]);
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
    dispatch(setWorkplanAllFilter({ activeTab: value }));
    setTimeout(() => {
      dispatch(setWorkplanAllFilter({ expand: true }));
    }, 600);
  };
  const handleWorkplanPolicy = (policy) => {
    dispatch(
      setWorkplanAllFilter({
        editWorkplanPolicy: policy,
        selectedManagedRoute: [],
        createPolicy: true,
      })
    );
    let newStateActiveTasks = [];
    let newCollectedContainerNumber = [0, 100];
    let newCollectedWeight = [0, 100];
    let newWorkingHr = [0, 24];
    if (policy?.collection_container_number !== null) {
      newStateActiveTasks.push("collectedContainerNumber");
      newCollectedContainerNumber[1] = policy?.collection_container_number;
    }
    if (policy?.collection_container_weight !== null) {
      newStateActiveTasks.push("collection_container_weight");
      newCollectedWeight[1] = policy?.collection_container_weight;
    }
    if (policy?.working_hour !== null) {
      newStateActiveTasks.push("workingHours");
      newWorkingHr[1] = policy?.working_hour;
    }
    dispatch(
      setWorkplanAllFilter({
        policyName: policy?.name,
        is_overwrite_container_full_alarm:
          policy?.is_overwrite_container_full_alarm,
        selectedDriver: policy?.assigned_drivers ?? [],
        selectedVechile: policy?.assigned_vehicles ?? [],
        threshold:
          policy?.reason_choice && policy?.reason_choice?.includes("MUST")
            ? {
                threshold_value: [0, 100],
                threshold_type: "MUST_COLLECTED",
              }
            : {
                threshold_value: [
                  0,
                  policy?.full_range ? policy?.full_range : 100,
                ],
                threshold_type: "FULL",
              },
        bestRoute: policy?.fastest_route,
        target: {
          stateActiveTasks: newStateActiveTasks,
          collectedContainerNumber: newCollectedContainerNumber,
          collectedContainerPercentage: [0, 100],
          collectedWeight: newCollectedWeight,
          workingHours: newWorkingHr,
          total_planned: policy?.total_planned ?? 100,
        },
        containers: policy?.containers,
        container_groups: policy?.container_groups,
        selectedManagedRoute: policy?.managed_routes ?? [],
      })
    );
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
    selectedPolicy,
  } = useSelector((state) => state.workplanReducer);
  const saveWorkplanAndExecute = () => {
    if (containsForbiddenSymbols(wpName)) {
      toast.error(
        translate("Forbidden symbol detected in name. Please remove it")
      );
    }
    dispatch(
      setWorkplanAllFilter({
        workplanName: wpName,
      })
    );
    dispatch(
      saveWorkplanSave((workplan) => {
        console.log("workplan", workplan);
        toast.info("Please wait. Workplan Saved, now executing");

        handleClose();
        dispatch(
          executeWorkplanSave(workplan, () => {
            navigate("/newWorkplan");
            dispatch(fetchWorkplan());
            dispatch(
              setWorkplanAllFilter({
                previewMode: false,
              })
            );
          })
        );
      })
    );
  };
  const saveWorkplanStart = () => {
    if (containsForbiddenSymbols(wpName)) {
      toast.error(
        translate("Forbidden symbol detected in name. Please remove it")
      );
      return;
    }
    dispatch(
      setWorkplanAllFilter({
        workplanName: wpName,
      })
    );
    dispatch(
      saveWorkplanSave(() => {
        if (!editWorkplan) {
          navigate("/newWorkplan");
          dispatch(fetchWorkplan());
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

  const [value, setValue] = React.useState(0);

  const handleChangeTab = (event, newValue) => {
    setValue(newValue);
  };

  const taskList = [
    {
      name: translate("Collected Containers (num)"),
      id: "collectedContainerNumber",
      value: "collection_container_number",
    },
    // {
    //   name: "Collected Containers (%)",
    //   range: collectedContainerPercentage,
    //   id: "collectedContainerPercentage",
    //   customMinValue: 0,
    //   customMaxValue: 100,
    // },
    {
      name: translate("Collected Weight(Tn)"),
      id: "collection_container_weight",
      value: "collection_container_weight",
    },
    {
      name: translate("Working Hours (Hr)"),
      value: "working_hour",
    },
  ];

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
                  sx={{ fontSize: "15px", textAlign: localStorage.getItem('language') === 'he'?"right" : "left" }}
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
                  onClick={() => {
                    setPanel("panel1");
                  }}
                  selected={expanded.includes("panel1") ? true : false}
                >
                  {translate("Trash Origin")}
                </StyledTypo>
                <StyledTypo
                  sx={{}}
                  onClick={() => {
                    setPanel("panel2");
                  }}
                  selected={expanded.includes("panel2") ? true : false}
                >
                  {translate("Workplan Policy")}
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
                  onClick={() => setPanel("panel3")}
                  selected={expanded.includes("panel3") ? true : false}
                >
                  {translate("Scheduler")}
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
                        <Box>
                          <Typography
                            sx={{ fontSize: "15px", marginBottom: "7px" }}
                          >
                            {translate("Select Waste Origin")}{" "}
                          </Typography>
                        </Box>
                        <Box display={"flex"} gap={"8px"}>
                          <Box
                            display={"flex"}
                            alignItems={"end"}
                            justifyContent={"center"}
                            width={"56px"}
                            height={"56px"}
                            bgcolor={"#EEEEEE"}
                            position={"relative"}
                            borderRadius={"8px"}
                            sx={{
                              cursor: "pointer",
                              border: "1px solid #DDDDDD",
                            }}
                          >
                            <img
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                              src={
                                wasteOrigin.find(
                                  (d) => d?.type === dashboardType
                                )?.img
                              }
                              alt={"source"}
                            />
                          </Box>
                          <Typography
                            style={{
                              fontSize: "14px",
                              marginBottom: "7px",
                              color: "#7E8299",
                              paddingTop: "10px",
                            }}
                          >
                            {wasteOrigin.find((d) => d?.type === dashboardType)
                              ? translate(
                                  wasteOrigin.find(
                                    (d) => d?.type === dashboardType
                                  )?.title
                                )
                              : ""}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                    <Grid item margin={"1rem"} xs={5}>
                      <Typography
                        sx={{
                          textDecoration: "underline",
                          cursor: "pointer",
                        }}
                        id="edit"
                        onClick={() => handleEdit("where")}
                      >
                        {translate("Edit")}
                      </Typography>
                    </Grid>
                  </Grid>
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
                          sx={{ fontSize: "15px", marginBottom: "16px" }}
                        >
                          {translate("Working Area")}{" "}
                        </Typography>
                        <Grid container>
                          <Grid item xs={6}>
                            <Box
                              display={"flex"}
                              gap={"5px"}
                              alignItems={"center"}
                              mb={"10px"}
                            >
                              <img src={listIcon} alt="list" />
                              <Typography sx={{ fontSize: "15px" }}>
                                {translate("Cities")}{" "}
                                {/* <span style={{ fontSize: "11px" }}>
                              {selectedCity &&
                                selectedCity?.length + "  selected"}
                            </span> */}
                              </Typography>
                            </Box>
                            <ul style={{ color: "#7E8299" }}>
                              {!!selectedCity.length &&
                                selectedCity.map((d) => (
                                  <li>
                                    <Typography
                                      sx={{
                                        fontSize: "15px",
                                        color: "#7E8299",
                                        paddingBottom: "5px",
                                      }}
                                    >
                                      {d}
                                    </Typography>
                                  </li>
                                ))}
                            </ul>
                          </Grid>
                          <Grid item xs={6}>
                            <Box
                              display={"flex"}
                              gap={"5px"}
                              alignItems={"center"}
                              mb={"10px"}
                            >
                              <img src={listIcon} alt="list" />
                              <Typography sx={{ fontSize: "15px" }}>
                                {translate("Region")}{" "}
                                {/* <span style={{ fontSize: "11px" }}>
                              {selectedCity &&
                                selectedCity?.length + "  selected"}
                            </span> */}
                              </Typography>
                            </Box>
                            <ul style={{ color: "#7E8299" }}>
                              {!!selectedRegion.length &&
                                selectedRegion.map((d) => (
                                  <li>
                                    <Typography
                                      sx={{
                                        fontSize: "15px",
                                        color: "#7E8299",
                                        paddingBottom: "5px",
                                      }}
                                    >
                                      {d}
                                    </Typography>
                                  </li>
                                ))}
                            </ul>
                          </Grid>
                          <Grid item xs={6}>
                            <Box
                              display={"flex"}
                              gap={"5px"}
                              alignItems={"center"}
                              mb={"10px"}
                            >
                              <img src={listIcon} alt="list" />
                              <Typography sx={{ fontSize: "15px" }}>
                                {translate("Zone")}{" "}
                                {/* <span style={{ fontSize: "11px" }}>
                              {selectedCity &&
                                selectedCity?.length + "  selected"}
                            </span> */}
                              </Typography>
                            </Box>
                            <ul style={{ color: "#7E8299" }}>
                              {!!selectedZone.length &&
                                selectedZone.map((d) => (
                                  <li>
                                    <Typography
                                      sx={{
                                        fontSize: "15px",
                                        color: "#7E8299",
                                        paddingBottom: "5px",
                                      }}
                                    >
                                      {d}
                                    </Typography>
                                  </li>
                                ))}
                            </ul>
                          </Grid>
                          <Grid item xs={6}>
                            <Box
                              display={"flex"}
                              gap={"5px"}
                              alignItems={"center"}
                              mb={"10px"}
                            >
                              <img src={listIcon} alt="list" />
                              <Typography sx={{ fontSize: "15px" }}>
                                {translate("Site")}{" "}
                                {/* <span style={{ fontSize: "11px" }}>
                              {selectedCity &&
                                selectedCity?.length + "  selected"}
                            </span> */}
                              </Typography>
                            </Box>
                            <ul style={{ color: "#7E8299" }}>
                              {!!selectedSite.length &&
                                selectedSite.map((d) => (
                                  <li>
                                    <Typography
                                      sx={{
                                        fontSize: "15px",
                                        color: "#7E8299",
                                        paddingBottom: "5px",
                                      }}
                                    >
                                      {d}
                                    </Typography>
                                  </li>
                                ))}
                            </ul>
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                    <Grid item margin={"1rem"} xs={5}>
                      <Typography
                        sx={{
                          textDecoration: "underline",
                          cursor: "pointer",
                        }}
                        id="edit"
                        onClick={() => handleEdit("where")}
                      >
                        {translate("Edit")}
                      </Typography>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
              {selectedPolicy && !!selectedPolicy.length && (
                <Accordion
                  expanded={expanded.includes("panel2")}
                  onChange={() => {}}
                >
                  <AccordionSummary1
                    aria-controls="panel1d-content"
                    id="panel1d-header"
                    sx={{
                      "&:after": {
                        display: "none",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        borderBottom: "1px solid #d3d3d3",
                        borderColor: "divider",
                        marginLeft: "-18px",
                        width: "100%",
                      }}
                    >
                      <AntTabs
                        value={value}
                        onChange={handleChangeTab}
                        aria-label="basic tabs example"
                      >
                        {selectedPolicy.map((policy) => (
                          <AntTab label={policy?.name} key={policy?.id} />
                        ))}
                      </AntTabs>
                    </Box>
                  </AccordionSummary1>
                  <AccordionDetails>
                    <Box sx={{ width: "100%" }}>
                      {selectedPolicy.map((policy, index) => (
                        <CustomTabPanel value={value} index={index}>
                          <PolicyTab
                            policy={policy}
                            handleWorkplanPolicy={handleWorkplanPolicy}
                            handleEdit={handleEdit}
                            taskList={taskList}
                          />
                        </CustomTabPanel>
                      ))}
                    </Box>
                  </AccordionDetails>
                </Accordion>
              )}

              <Accordion
                expanded={expanded.includes("panel3")}
                onChange={() => setPanel("panel3")}
              >
                <AccordionSummary
                  aria-controls="panel2d-content"
                  id="panel2d-header"
                  style={{ padding: "0" }}
                >
                  <Typography>{translate("Scheduler")}</Typography>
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
                          {/* <Box>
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
                          </Box> */}
                          <Box>
                            <Typography
                              sx={{ fontSize: "15px", marginBottom: "7px" }}
                            >
                              <img
                                src={clockSvg}
                                alt="clock"
                                style={{ marginRight: "7px" }}
                              />{" "}
                              {translate("Repeat Period")}{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "14px",
                                color: "lightgray",
                                marignLeft: "7px",
                              }}
                            >
                              {repeat === "DAY"
                                ? "Daily" +
                                  " " +
                                  `${start_time?.hours}:${start_time?.minutes} ${start_time?.type}`
                                : repeat === "WEEK"
                                ? "Weekly" +
                                  " " +
                                  (day_week_month && !!day_week_month.length
                                    ? day_week_month.join(", ")
                                    : "") +
                                  " " +
                                  `${start_time?.hours}:${start_time?.minutes} ${start_time?.type}`
                                : repeat === "INSTANT"
                                ? "Instant"
                                : "-"}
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
                        id="edit"
                        onClick={() => handleEdit("when")}
                      >
                        {translate("Edit")}
                      </Typography>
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
                  {true && (
                    <IconButton disableRipple>
                      {localStorage.getItem("language") === "he" ? (
                        <ArrowForwardIos style={{ width: "12px" }} />
                      ) : (
                        <ArrowBackIosNewIcon style={{ width: "12px" }} />
                      )}
                    </IconButton>
                  )}
                  {!editWorkplanPressed
                    ? translate("Cancel")
                    : translate("Back to List")}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
              { ((editWorkplan && editWorkplan?.disable_action === false) || !editWorkplan) && <Typography
                  sx={{
                    height: "40px",
                    borderRadius: "40px",
                    padding: "8px 16px 8px 21px",
                    backgroundColor: (theme) => theme.palette.info.main,
                    cursor: "pointer",
                    color: "white",
                  }}
                  onClick={handleClickSaveExecuteModal}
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
                  {translate("Save and execute")}
                </Typography>}
              {((editWorkplan && editWorkplan?.disable_action === false) || !editWorkplan)  &&  <Typography
                  sx={{
                    height: "40px",
                    borderRadius: "40px",
                    padding: "8px 16px 8px 21px",
                    backgroundColor: (theme) => theme.palette.info.main,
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
                  {translate("Save to My List")}
                </Typography>}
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
                      saveWorkplanAndExecute();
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

                <Box sx={{ display: "flex", gap: "1rem" }}>
                  <StyledTextField
                    placeholder={translate("Workplan")}
                    value={wpName}
                    onChange={(e) => {
                      if (containsForbiddenSymbols(e.target.value)) {
                        toast.error(
                          translate(
                            "Forbidden symbol detected in name. Please remove it"
                          )
                        );
                      }
                      setWPName(e.target.value);
                    }}
                    sx={{ flex: "1" }}
                  ></StyledTextField>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "3px",
                    margin:'12px 7px'
                  }}
                >
                  <Typography sx={{ fontSize: "14px" }}>Static</Typography>
                  <Box>
                    <Switch
                      checked={dynamicUpdate}
                      onClick={() =>
                        dispatch(
                          setWorkplanAllFilter({
                            dynamicUpdate: !dynamicUpdate,
                          })
                        )
                      }
                    />
                  </Box>
                  <Typography sx={{ fontSize: "14px" }}>Dynamic</Typography>
                </Box>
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
              </DialogContent>
            </BootstrapDialog>
          </div>
          {/* Modal */}
          <div>
            <BootstrapDialog
              onClose={handleCloseSaveExecuteModal}
              aria-labelledby="customized-dialog-title"
              open={open1}
            >
              <BootstrapDialogTitle
                id="customized-dialog-title"
                onClose={handleCloseSaveExecuteModal}
              >
                {translate("Save and execute")}
              </BootstrapDialogTitle>
              <DialogContent dividers>
                <Typography sx={{ fontSize: "14px", margin: "1rem 0" }}>
                  {" "}
                  {translate("Workplan Name")}
                </Typography>

                <Box sx={{ display: "flex", gap: "1rem" }}>
                  <StyledTextField
                    placeholder={translate("Workplan")}
                    value={wpName}
                    onChange={(e) => {
                      if (containsForbiddenSymbols(e.target.value)) {
                        toast.error(
                          translate(
                            "Forbidden symbol detected in name. Please remove it"
                          )
                        );
                      }
                      setWPName(e.target.value);
                    }}
                    sx={{ flex: "1" }}
                  ></StyledTextField>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "3px",
                  }}
                >
                  <Typography sx={{ fontSize: "14px" }}>Static</Typography>
                  <Box>
                    <Switch
                      checked={dynamicUpdate}
                      onClick={() =>
                        dispatch(
                          setWorkplanAllFilter({
                            dynamicUpdate: !dynamicUpdate,
                          })
                        )
                      }
                    />
                  </Box>
                  <Typography sx={{ fontSize: "14px" }}>Dynamic</Typography>
                </Box>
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
              </DialogContent>
            </BootstrapDialog>
          </div>
          {/* Modal */}
          <div>
            <BootstrapDialog
              onClose={handleCloseSaveExecuteModal}
              aria-labelledby="customized-dialog-title"
              open={open1}
            >
              <BootstrapDialogTitle
                id="customized-dialog-title"
                onClose={handleCloseSaveExecuteModal}
              >
                {translate("Save and execute")}
              </BootstrapDialogTitle>
              <DialogContent dividers>
                <Typography sx={{ fontSize: "14px", margin: "1rem 0" }}>
                  {" "}
                  {translate("Workplan Name")}
                </Typography>

                
                  <Box sx={{ display: "flex", gap: "1rem" }}>
                    <StyledTextField
                      placeholder={translate("Workplan")}
                      value={wpName}
                      onChange={(e) => {
                        if (containsForbiddenSymbols(e.target.value)) {
                          toast.error(
                            translate(
                              "Forbidden symbol detected in name. Please remove it"
                            )
                          );
                        }
                        setWPName(e.target.value);
                      }}
                      sx={{ flex: "1" }}
                    ></StyledTextField>
                   
                  </Box>
                  <Box
                  sx={{
                    gap: "3px",
                    margin:'12px 7px'
                  }}
                >
                  <Typography sx={{ fontSize: "14px" }}>Static</Typography>
                  <Box>
                    <Switch
                      checked={dynamicUpdate}
                      onClick={() =>
                        dispatch(
                          setWorkplanAllFilter({
                            dynamicUpdate: !dynamicUpdate,
                          })
                        )
                      }
                    />
                  </Box>
                  <Typography sx={{ fontSize: "14px" }}>Dynamic</Typography>
                </Box>
              {((editWorkplan && editWorkplan?.disable_action === false) || !editWorkplan) &&  <button
                      className="btn btn-success"
                      autoFocus
                      disabled={loading}
                      cursor={loading ? "not-allowed" : "pointer"}
                      style={{
                        padding: "0 1.3rem",
                        backgroundColor: "#41C76D",
                        color: "white",
                      }}
                      onClick={() => saveWorkplanAndExecute()}
                    >
                      {translate("Save and execute")}
                    </button>}
              </DialogContent>
            </BootstrapDialog>
          </div>
        </>
      </LayoutContainer>
    </div>
  );
}

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default PreviewWorkplan;
