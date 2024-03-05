import {
  Box,
  Grid,
  IconButton,
  TextField,
  List,
  Tabs,
  Tab,
  Button,
  InputAdornment,
  FormControlLabel,
  Popover,
} from "@mui/material";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { setPreviewEditStatus } from "@/Redux/Action/newWorkplanAction";
import {
  executeWorkplanSave,
  fetchWorkplanPerformance,
  onSelectCurrentWorkplan,
  resetWorkplan,
  saveWorkplanPolicySave,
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
import listIcon from "@/assets/images/listIcon.svg";
import heartSvg from "@/assets/images/heart.svg";
import logicSvg from "@/assets/images/logic.svg";
import thresholdSvg from "@/assets/images/threshold.svg";
import {
  ArrowBackIosNew,
  Close,
  KeyboardArrowRight,
  Search,
} from "@mui/icons-material";
import LayoutContainer from "@/Containers/WorkplanNewLayout";
import CustomDialog from "@/Components/CustomDialog";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { isArray } from "lodash";
import { AddMoreTypes } from "@/Containers/WorkplanNewLayout/components/MainTab/components/Policy/AddMoreTypes";
import { AddPolicyTo } from "@/Containers/WorkplanNewLayout/components/MainTab/components/Policy/AddPolicyTo";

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
            right: 8,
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
      left: "0",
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

  const {
    editWorkplan,
    previewMode,
    workplanName,
    FromInteractivePage,
    wasteOrigin,
    dashboardType,
  } = useSelector((state) => state.workplanReducer);

  const { expandStatus } = useSelector((state) => state.newWorkplanReducer);
  console.log("editWorkplan", editWorkplan);
  const [expanded, setExpanded] = React.useState(["panel1", "panel2"]);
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
        bestRoute: policy?.collection_container_number,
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
            title={"Are you sure you want to execute the workplan?"}
          />
          <CustomDialog
            onClose={handleCloseWarningModal}
            open={openWarning}
            onConfirm={handleClosePreview}
            title={
              "Are you sure you want to go back? Any changes made will be discarded."
            }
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
                      marginLeft: "auto",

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
                  <Grid container sx={{ textAlign: "left" }}>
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
                            {translate("Select Waste Category")}{" "}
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
                            {
                              wasteOrigin.find((d) => d?.type === dashboardType)
                                ?.title
                            }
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
                  <Grid container sx={{ textAlign: "left" }}>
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
                          <Grid container spacing={4}>
                            <Grid item container xs={4}>
                              <Box width={"100%"}>
                                <Box
                                  display={"flex"}
                                  justifyContent={"space-between"}
                                  alignItems={"center"}
                                >
                                  <Box
                                    display={"flex"}
                                    alignItems={"center"}
                                    gap={"5px"}
                                  >
                                    <img
                                      src={thresholdSvg}
                                      alt="clock"
                                      style={{ marginRight: "7px" }}
                                    />
                                    <Typography>
                                      {" "}
                                      {translate("Reason")}
                                    </Typography>
                                  </Box>
                                  <Typography
                                    sx={{
                                      textDecoration: "underline",
                                      cursor: "pointer",
                                      textAlign: "right",
                                    }}
                                    id="edit"
                                    onClick={() => {
                                      handleWorkplanPolicy(policy);
                                      handleEdit("analytic");
                                      dispatch(
                                        setWorkplanAllFilter({
                                          thresholdTab: 0,
                                        })
                                      );
                                    }}
                                  >
                                    {translate("Edit")}
                                  </Typography>
                                </Box>

                                <Box>
                                  <Box
                                    pt={"15px"}
                                    component={"ul"}
                                    color={"lightgrey"}
                                  >
                                    <li
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "5px",
                                      }}
                                    >
                                      <Typography
                                        color="grey.dark"
                                        fontSize={"15px"}
                                      >
                                        Collection Reason:
                                      </Typography>
                                      <span style={{ color: "lightgrey" }}>
                                        {(policy?.reason_choice
                                          ? policy?.reason_choice?.includes(
                                              "FULL"
                                            )
                                            ? "Full"
                                            : "Must Collected"
                                          : "") ?? ""}
                                      </span>
                                    </li>
                                    <li
                                      style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "5px",
                                      }}
                                    >
                                      {policy?.reason_choice &&
                                      policy?.reason_choice?.includes(
                                        "FULL"
                                      ) ? (
                                        <>
                                          <Typography
                                            color="grey.dark"
                                            fontSize={"15px"}
                                          >
                                            Full container:
                                          </Typography>
                                          <span style={{ color: "lightgrey" }}>
                                            {policy?.full_range}%
                                          </span>
                                        </>
                                      ) : (
                                        <></>
                                      )}
                                    </li>
                                  </Box>
                                </Box>
                              </Box>
                              <Box width={"100%"}>
                                <Box>
                                  <Box
                                    display={"flex"}
                                    justifyContent={"space-between"}
                                    alignItems={"center"}
                                  >
                                    <Box
                                      display={"flex"}
                                      alignItems={"center"}
                                      gap={"5px"}
                                    >
                                      <img
                                        src={thresholdSvg}
                                        alt="clock"
                                        style={{ marginRight: "7px" }}
                                      />
                                      <Typography>
                                        {" "}
                                        {translate("Target")}
                                      </Typography>
                                    </Box>

                                    <Typography
                                      sx={{
                                        textDecoration: "underline",
                                        cursor: "pointer",
                                        textAlign: "right",
                                      }}
                                      id="edit"
                                      onClick={() => {
                                        handleEdit("analytic");
                                        handleWorkplanPolicy(policy);
                                        dispatch(
                                          setWorkplanAllFilter({
                                            thresholdTab: 1,
                                          })
                                        );
                                      }}
                                    >
                                      {translate("Edit")}
                                    </Typography>
                                  </Box>

                                  <Box>
                                    <Box
                                      pt={"5px"}
                                      component={"ul"}
                                      color={"lightgrey"}
                                    >
                                      {taskList.map((task) => (
                                        <li
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "5px",
                                          }}
                                        >
                                          <Typography
                                            color="grey.dark"
                                            fontSize={"15px"}
                                          >
                                            {task?.name}:
                                          </Typography>
                                          <span style={{ color: "lightgrey" }}>
                                            {policy[task?.value] ?? ""}
                                          </span>
                                        </li>
                                      ))}
                                    </Box>
                                  </Box>
                                </Box>
                              </Box>
                            </Grid>

                            <Grid item container xs={4}>
                              <Box width={"100%"}>
                                <Box>
                                  <Box
                                    display={"flex"}
                                    justifyContent={"space-between"}
                                    alignItems={"center"}
                                  >
                                    <Box
                                      display={"flex"}
                                      alignItems={"center"}
                                      gap={"5px"}
                                    >
                                      <img
                                        src={logicSvg}
                                        alt="clock"
                                        style={{ marginRight: "7px" }}
                                      />

                                      <Typography>
                                        {" "}
                                        {translate("Logic")}
                                      </Typography>
                                    </Box>
                                    <Typography
                                      sx={{
                                        textDecoration: "underline",
                                        cursor: "pointer",
                                        textAlign: "right",
                                      }}
                                      id="edit"
                                      onClick={() => {
                                        handleEdit("analytic");
                                        handleWorkplanPolicy(policy);
                                        dispatch(
                                          setWorkplanAllFilter({
                                            thresholdTab: 2,
                                          })
                                        );
                                      }}
                                    >
                                      {translate("Edit")}
                                    </Typography>
                                  </Box>

                                  <Box>
                                    <Box
                                      pt={"5px"}
                                      component={"ul"}
                                      color={"lightgrey"}
                                    >
                                      <li
                                        style={{
                                          display: "flex",
                                          alignItems: "center",
                                          gap: "5px",
                                          paddingBottom: "5px",
                                        }}
                                      >
                                        <Typography
                                          color="grey.dark"
                                          fontSize={"15px"}
                                        >
                                          Fastest Route:
                                        </Typography>
                                        <span style={{ color: "lightgrey" }}>
                                          {policy?.fastest_route
                                            ? "Enable"
                                            : "Disable"}
                                        </span>
                                      </li>
                                      <li
                                        style={{
                                          display: "flex",
                                          alignItems: "start",
                                          flexDirection: "column",
                                          gap: "5px",
                                          paddingBottom: "5px",
                                        }}
                                      >
                                        <Typography
                                          color="grey.dark"
                                          fontSize={"15px"}
                                        >
                                          Managed Route:
                                        </Typography>
                                        {policy?.managed_routes &&
                                          policy?.managed_routes.map(
                                            (route) => (
                                              <span
                                                style={{ color: "lightgrey" }}
                                              >
                                                start:{" "}
                                                {route?.start_point_address
                                                  ?.name ?? ""}{" "}
                                                | end:{" "}
                                                {route?.end_point_address
                                                  ?.name ?? ""}
                                              </span>
                                            )
                                          )}
                                      </li>
                                      {/* <li
                                style={{
                                  display: "flex",
                                  alignItems: "start",
                                  flexDirection: "column",

                                  gap: "5px",
                                  paddingBottom: "5px",
                                }}
                              >
                                <Typography
                                  color="grey.dark"
                                  fontSize={"15px"}
                                >
                                  Priority:
                                </Typography>
                                <Box
                                  display={"flex"}
                                  flexDirection={"column"}
                                  alignItems={"start"}
                                  pl={"5px"}
                                >
                                  <span style={{ color: "lightgrey" }}>
                                    High:Full
                                  </span>
                                  <span style={{ color: "lightgrey" }}>
                                    Medium:Must
                                  </span>
                                  <span style={{ color: "lightgrey" }}>
                                    Moderate:Offline
                                  </span>
                                  <span style={{ color: "lightgrey" }}>
                                    Low:Since Last Pickup
                                  </span>
                                </Box>
                              </li>
                              <li
                                style={{
                                  display: "flex",
                                  alignItems: "start",
                                  flexDirection: "column",

                                  gap: "5px",
                                  paddingBottom: "5px",
                                }}
                              >
                                <Typography
                                  color="grey.dark"
                                  fontSize={"15px"}
                                >
                                  Limitation:
                                </Typography>
                                <span style={{ color: "lightgrey" }}>
                                  Truck Weight:Max 30Tn
                                </span>
                              </li> */}
                                    </Box>
                                  </Box>
                                </Box>
                              </Box>
                            </Grid>
                            <Grid item container xs={4}>
                              <Box width={"100%"}>
                                <AddMoreTypes
                                  options={
                                    Vehicles
                                      ? Vehicles.map((d) => ({
                                          ...d,
                                          name: String(d?.vehicle_name),
                                          value: String(d?.vehicle_name),
                                        }))
                                      : []
                                  }
                                  altDesign={true}
                                  policy={policy}
                                  title={"Add Vehicle Id"}
                                  selected={policy?.assigned_vehicles}
                                  handleClickOption={(data) => {
                                    let finlalPolicy = {
                                      ...policy,
                                      assigned_vehicles: data,
                                    };
                                    console.log(
                                      "vehicle 1",
                                      data,
                                      finlalPolicy
                                    );
                                    dispatch(
                                      saveWorkplanPolicySave(finlalPolicy)
                                    );
                                  }}
                                />
                                <AddMoreTypes
                                  title={"Add Driver"}
                                  selected={policy?.assigned_drivers}
                                  options={
                                    driverList
                                      ? driverList.map((d) => ({
                                          ...d,
                                          name:
                                            String(d?.first_name) +
                                            String(d?.last_name),
                                          id: d?.id,
                                        }))
                                      : []
                                  }
                                  handleClickOption={(data) => {
                                    let finlalPolicy = {
                                      ...policy,
                                      assigned_drivers: data,
                                    };
                                    console.log("vehicle driver 1", data);
                                    dispatch(
                                      saveWorkplanPolicySave(finlalPolicy)
                                    );
                                  }}
                                  driver={true}
                                  altDesign={true}
                                  policy={policy}
                                />
                                <AddPolicyTo
                                  altDesign={true}
                                  policy={policy}
                                  title={"Add Driver"}
                                  selected={[]}
                                  options={
                                    driverList
                                      ? driverList.map((d) => ({
                                          ...d,
                                          name:
                                            String(d?.first_name) +
                                            String(d?.last_name),
                                          value: d?.id,
                                        }))
                                      : []
                                  }
                                  selectedCity={selectedCity}
                                  stateSelectedRegion={selectedRegion}
                                  stateSelectedSite={selectedSite}
                                  selectedZone={selectedZone}
                                  handleClickRemove={(head) => {}}
                                  handleClickOption={(data) => {}}
                                />
                              </Box>
                            </Grid>
                          </Grid>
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
                  <Grid container sx={{ textAlign: "left" }}>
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
                  }}
                >
                  {true && (
                    <IconButton disableRipple>
                      <ArrowBackIosNewIcon style={{ width: "12px" }} />
                    </IconButton>
                  )}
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
              </Box>
            </Box>
          </Box>

          {/* Modal */}
          <div>
            <BootstrapDialog
              onClose={handleClose}
              aria-labelledby="customized-dialog-title"
              open={open}
            >
              <BootstrapDialogTitle
                id="customized-dialog-title"
                onClose={handleClose}
              >
                {editWorkplan
                  ? translate("Save Workplan")
                  : translate("Add Workplan to list")}
              </BootstrapDialogTitle>
              <DialogContent dividers>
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

const AddMoreTypes1 = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = true,
  singleSelect = false,
  previewMode = false,
  hideSelectAll,
  title,
  driver = false,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [selectedOptions, setSelectedOptions] = React.useState([]);
  React.useEffect(() => {
    if (selected) {
      setSelectedOptions(selected);
    }
  }, [selected]);

  const handleSelect = (data) => {
    if (!singleSelect) {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions(selectedOptions.filter((el) => el !== data));
      } else {
        setSelectedOptions([...selectedOptions, data]);
      }
    } else {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions([data]);
      }
    }
  };

  const handleSelectDeselect = () => {
    if (selectedOptions.length === options.length) {
      setSelectedOptions([]);
    } else {
      setSelectedOptions(
        options &&
          options.map((el) => {
            return nestedOptions ? el?.value : el;
          })
      );
    }
  };

  const [search, setSearch] = React.useState("");

  return (
    <>
      <Box
        width={"100%"}
        justifyContent={"end"}
        flex={1}
        display={"flex"}
        alignItems={"center"}
        gap={"0"}
        sx={{ padding: "3px 10px" }}
      >
        {driver ? (
          <Box
            display={"flex"}
            flexDirection={"column"}
            width={"100%"}
            alignItems={"start"}
            pb={"8px"}
          >
            <Typography
              style={{
                fontSize: "13px",
                textTransform: "none",
                color: "rgba(50, 146, 235, 1)",
              }}
            >
              Assign Vehicle ID
            </Typography>

            <StyledButton onClick={handleClick}>
              <Typography
                style={{
                  fontSize: "13px",
                  textTransform: "none",
                  color: "rgba(50, 146, 235, 1)",
                }}
              >
                Select
              </Typography>
            </StyledButton>
          </Box>
        ) : (
          <Box
            display={"flex"}
            flexDirection={"column"}
            width={"100%"}
            alignItems={"start"}
            pb={"8px"}
          >
            <Typography
              style={{
                fontSize: "13px",
                textTransform: "none",
              }}
              color="primary"
            >
              Assign Driver
            </Typography>
            <StyledButton onClick={handleClick}>
              <Typography style={{ fontSize: "13px", textTransform: "none" }}>
                Select
              </Typography>
            </StyledButton>
          </Box>
        )}
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "24px 19px 2px 19px",
            width: "259px",
          },
        }}
      >
        <Box>
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            <Box padding={"5px 0 10px 0"}>
              {/* {!hideSelectAll && <Button onClick={handleSelectDeselect}>
                {selectedOptions.length === options.length
                  ? translate("DESELECT ALL")
                  : translate("SELECT ALL")}
              </Button>} */}
              <Typography fontSize={"12px"}>{title ?? ""}</Typography>
            </Box>

            <Box padding={"5px 0 10px 0"}>
              <TextField
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                  style: {
                    borderRadius: "7px",
                  },
                }}
                size="small"
                placeholder={translate("Search")}
              />
            </Box>

            {options &&
              isArray(options) &&
              options
                .filter((el) =>
                  nestedOptions
                    ? el?.name.toLowerCase().includes(search.toLowerCase())
                    : el.toLowerCase().includes(search.toLowerCase())
                )
                .map((head) => (
                  <FormControlLabel
                    sx={{}}
                    control={
                      <StyledCheckbox
                        color="primary"
                        isActive={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        checked={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        onClick={() =>
                          handleSelect(nestedOptions ? head?.value : head)
                        }
                      />
                    }
                    label={
                      <CheckboxLabel>
                        {nestedOptions ? head?.name : head}
                      </CheckboxLabel>
                    }
                  />
                ))}
          </Box>

          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 19px 10px 0"}
          >
            <Button
              fullWidth
              variant={"contained"}
              color="info"
              onClick={() => {
                handleClose();
                handleClickOption(selectedOptions);
              }}
            >
              Apply
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
};

const AddPolicyTo1 = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = true,
  singleSelect = false,
  previewMode = false,
  hideSelectAll,
  title,
  driver = false,
}) => {
  const { containerGroupOptions } = useSelector(
    (state) => state.workplanReducer
  );

  const { allContainers } = useSelector((state) => state.containerReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);

  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [selectedOptions, setSelectedOptions] = React.useState([]);
  React.useEffect(() => {
    if (selected) {
      setSelectedOptions(selected);
    }
  }, [selected]);

  const handleSelect = (data) => {
    if (!singleSelect) {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions(selectedOptions.filter((el) => el !== data));
      } else {
        setSelectedOptions([...selectedOptions, data]);
      }
    } else {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions([data]);
      }
    }
  };

  const handleSelectDeselect = () => {
    if (selectedOptions.length === options.length) {
      setSelectedOptions([]);
    } else {
      setSelectedOptions(
        options &&
          options.map((el) => {
            return nestedOptions ? el?.value : el;
          })
      );
    }
  };

  const [search, setSearch] = React.useState("");

  const PolicyIcon = (color = "#7239EA") => {
    return (
      <svg
        width="15"
        height="16"
        viewBox="0 0 15 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.55263 7.2H1.97368V12.8H3.55263V7.2ZM8.28947 7.2H6.71053V12.8H8.28947V7.2ZM15 14.4H0V16H15V14.4ZM13.0263 7.2H11.4474V12.8H13.0263V7.2ZM7.5 1.808L11.6132 4H3.38684L7.5 1.808ZM7.5 0L0 4V5.6H15V4L7.5 0Z"
          fill={color}
        />
      </svg>
    );
  };

  const menuItems = [
    { name: "Container Group", options: containerGroupOptions, selected: [] },
    {
      name: "Container Region",
      options: Region
        ? Region.map((el) => ({
            name: el?.name,
            value: el?.id,
          }))
        : [],
      selected: [],
    },
    {
      name: "Container Site",
      options: Sites
        ? Sites.map((el) => ({
            name: el?.name,
            value: el?.id,
          }))
        : [],
      selected: [],
    },
  ];
  return (
    <>
      <Box
        width={"100%"}
        justifyContent={"end"}
        flex={1}
        display={"flex"}
        alignItems={"center"}
        gap={"0"}
        sx={{ padding: "3px 10px" }}
      >
        <Box
          display={"flex"}
          flexDirection={"column"}
          width={"100%"}
          alignItems={"start"}
          pb={"8px"}
        >
          <Typography
            style={{
              fontSize: "13px",
              textTransform: "none",
              color: "rgba(113, 113, 113, 1)",
            }}
          >
            Apply Policy to..
          </Typography>
          <StyledButton
            onClick={handleClick}
            startIcon={PolicyIcon("black")}
            style={{ flex: 1 }}
          >
            <Typography
              style={{
                fontSize: "13px",
                textTransform: "none",
                color: "rgba(113, 113, 113, 1)",
              }}
            >
              Select Group
            </Typography>
          </StyledButton>
        </Box>
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "3px 19px 3px 14px",
            width: "259px",
            position: "relative",
          },
        }}
      >
        {menuItems.map((menuData) => {
          return (
            <AnchorPopOver
              title={"Add " + menuData?.name}
              name={menuData?.name}
              selected={menuData?.selected}
              options={
                menuData?.options
                  ? menuData?.options.map((d) => ({
                      ...d,
                      name: String(d?.first_name) + String(d?.last_name),
                      value: d?.id,
                    }))
                  : []
              }
              handleClickRemove={(head) => {}}
              handleClickOption={(data) => {}}
            />
          );
        })}
      </Popover>
    </>
  );
};
const StyledButton = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme }) => ({
  background: "rgba(245, 248, 250, 1)",
  border: "1px solid rgba(214, 214, 214, 1)",
  width: "100%",
  justifyContent: "start",
}));
const AnchorPopOver = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = true,
  singleSelect = false,
  previewMode = false,
  hideSelectAll,
  title,
  driver = false,
  name,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [selectedOptions, setSelectedOptions] = React.useState([]);
  React.useEffect(() => {
    if (selected) {
      setSelectedOptions(selected);
    }
  }, [selected]);

  const handleSelect = (data) => {
    if (!singleSelect) {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions(selectedOptions.filter((el) => el !== data));
      } else {
        setSelectedOptions([...selectedOptions, data]);
      }
    } else {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions([data]);
      }
    }
  };

  const handleSelectDeselect = () => {
    if (selectedOptions.length === options.length) {
      setSelectedOptions([]);
    } else {
      setSelectedOptions(
        options &&
          options.map((el) => {
            return nestedOptions ? el?.value : el;
          })
      );
    }
  };

  const [search, setSearch] = React.useState("");

  return (
    <>
      <Box width={"100%"} sx={{ padding: "3px 10px" }}>
        <Box
          borderBottom={"1px solid #E2E2E2"}
          padding={"10px 0"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          onClick={handleClick}
        >
          <Typography>{name}</Typography>
          <KeyboardArrowRight />
        </Box>
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "24px 19px 2px 19px",
            width: "259px",
          },
        }}
      >
        <Box>
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            <Box padding={"5px 0 10px 0"}>
              {/* {!hideSelectAll && <Button onClick={handleSelectDeselect}>
                {selectedOptions.length === options.length
                  ? translate("DESELECT ALL")
                  : translate("SELECT ALL")}
              </Button>} */}
              <Typography fontSize={"12px"}>{title ?? ""}</Typography>
            </Box>

            <Box padding={"5px 0 10px 0"}>
              <TextField
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                  style: {
                    borderRadius: "7px",
                  },
                }}
                size="small"
                placeholder={translate("Search")}
              />
            </Box>

            {options &&
              isArray(options) &&
              options
                .filter((el) =>
                  nestedOptions
                    ? el?.name.toLowerCase().includes(search.toLowerCase())
                    : el.toLowerCase().includes(search.toLowerCase())
                )
                .map((head) => (
                  <FormControlLabel
                    sx={{}}
                    control={
                      <StyledCheckbox
                        color="primary"
                        isActive={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        checked={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        onClick={() =>
                          handleSelect(nestedOptions ? head?.value : head)
                        }
                      />
                    }
                    label={
                      <CheckboxLabel>
                        {nestedOptions ? head?.name : head}
                      </CheckboxLabel>
                    }
                  />
                ))}
          </Box>

          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 19px 10px 0"}
          >
            <Button
              fullWidth
              variant={"contained"}
              color="info"
              onClick={() => {
                handleClose();
                handleClickOption(selectedOptions);
              }}
            >
              Apply
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
};
const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));

export default PreviewWorkplan;
