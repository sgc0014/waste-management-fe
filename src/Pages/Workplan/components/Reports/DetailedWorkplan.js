import {
  Box,
  Button,
  Card,
  CardContent,
  Fade,
  FormControl,
  FormControlLabel,
  IconButton,
  LinearProgress,
  Pagination,
  PaginationItem,
  Radio,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  styled,
} from "@mui/material";
import React, { useEffect, useRef } from "react";
import Share from "./Share";
import ShareIcon from "@mui/icons-material/Share";
import { useDispatch, useSelector } from "react-redux";
import {
  onGetDetailedWorkplan,
  onGetSummaryWorkplan,
} from "../../../../Redux/Action/workplanAction";
import {
  Close,
  Download,
  KeyboardArrowRight,
  RouteTwoTone,
} from "@mui/icons-material";
import downloadIcon from "../../../../assets/images/editWorkplan/download.svg";
import { GET_DATA_FROM_CLICKED_CONTAINER } from "@/Redux/Action/types";
import { getDataFromClickedContainer } from "@/Redux/Action/mapAction";
import DownloadIcon from "@mui/icons-material/Download";
import axios1, { API } from "../../../../axiosConfig1";
import { translate } from "@/helpers/common";
import { ToastContainer, toast } from "react-toastify";

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: "uppercase",
  fontSize: "12px",
  fontWeight: 600,
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey4.main,
  fontSize: "14px",
  textTransform: "uppercase",
}));
const StyledFormControlLabel = styled((props) => {
  const { ...other } = props;
  return <FormControlLabel {...other} />;
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));

function DetailedWorkpanReport({ setDetailed }) {
  const dispatch = useDispatch();
  const tableRef = useRef();
  const {
    detailed: { detailedWorkplanReport, totalCount },
    executedData,
  } = useSelector((state) => state.workplanReducer);
  const [toggle, setToggle] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [pendingTask, setPendingTask] = React.useState(null);
  const generateDoc = async (data) => {
    setLoading(true);

    const link = document.createElement("a");
    link.target = "_blank";
    link.download = "report_" + new Date().getTime();

    console.log('EXECUTION DATA',executedData)
    await axios1
      .get(
        `api/work_plan/report/details/${executedData?.WORK_PLAN_ID}/download?occurence_from=${executedData?.EXECUTION_DATE}&occurence_to=${executedData?.EXECUTION_DATE}`,
        

        { responseType: "json" }
      )
      .then((res) => {
        setPendingTask(res.data);

        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };
  React.useEffect(() => {
    if (pendingTask) {
      toast.info("Please wait preparing your file.");

      getLinkForPending();
    }
  }, [pendingTask]);

  const getLinkForPending = async () => {
    const status = await axios1.get(`/api/${pendingTask?.task_id}/status`);
    if (status?.data?.state === "SUCCESS") {
      setPendingTask(null);
      window.open(API.slice(0, -1) + pendingTask?.path, "_blank");
    } else {
      setTimeout(() => {
        getLinkForPending();
      }, 5000);
    }
  };

  const [page, setPage] = React.useState(1);
  const handleChange = (event, value) => {
    setPage(value);
    dispatch(onGetDetailedWorkplan(value, (value - 1) * 10, () => {}));
  };
  const [headCells, setHeadCells] = React.useState([
    {
      id: "WORK_PLAN",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Work Plan Name",
      visible: true,
      sortKey: "WORK_PLAN",
    },

    {
      id: "CONTAINER_NAME",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: "Container Name",
      visible: true,
      sortKey: "CONTAINER_NAME",
    },
    {
      id: "CONTAINER_ID",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: "Container ID",
      visible: true,
      sortKey: "CONTAINER_ID",
    },

    {
      id: "ZONE",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Container Zone",
      visible: true,
      sortKey: "ZONE",
    },
    {
      id: "CONTAINER_ADDRESS",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: "Container Address",
      visible: true,
      sortKey: "CONTAINER_ADDRESS",
    },

    {
      id: "CONTAINER_TYPE",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Container Type",
      visible: true,
      sortKey: "CONTAINER_TYPE",
    },
    {
      id: "COLLECTED",
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: "Collected Yes/No",
      visible: true,
      sortKey: "COLLECTED",
    },
    {
      id: "LAST_UPDATED_AT",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Date Added To Workplan",
      visible: true,
      sortKey: "LAST_UPDATED_AT",
    },

    {
      id: "WORKPLAN_EXECUTED_DATE",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Collected Date & Time",
      visible: true,
      sortKey: "WORKPLAN_EXECUTED_DATE",
    },

    {
      id: "CONTAINER_ORDER_ID",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: "CONTAINER ORDER PICKUP",
      visible: true,
      sortKey: "CONTAINER_ORDER_ID",
    },
    {
      id: "PICKUP_REASON_WORK_PLAN",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Collect Reason",
      visible: true,
      sortKey: "PICKUP_REASON_WORK_PLAN",
    },
    {
      id: "DRIVER_REPORT",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Driver Report",
      visible: true,
      sortKey: "DRIVER_REPORT",
    },
    {
      id: "VOLUME_DURING_COLLECTION",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Volume During Collection",
      visible: true,
      sortKey: "VOLUME_DURING_COLLECTION",
    },

    {
      id: "Container_Update_After_Collected",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Container Update After Collected",
      visible: true,
      sortKey: "Container Update After Collected",
    },
    {
      id: "VOLUME_AFTER_PICKUP",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Container Volume After Collected",
      visible: true,
      sortKey: "VOLUME_AFTER_PICKUP",
    },
    // {
    //   id: 'WEIGHT_DURING_COLLECTION',
    //   numeric: true,
    //   disablePadding: false,
    //   sortable: false,
    //   label: ('WEIGHT_DURING_COLLECTION'),
    //   visible: true,
    //   sortKey: 'WEIGHT_DURING_COLLECTION'

    // },

    {
      id: "CITY",
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: "CITY",
      visible: true,
      sortKey: "CITY",
    },
    {
      id: "LAST_PICKUP",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Last Collected",
      visible: true,
      sortKey: "LAST_PICKUP",
    },
    {
      id: "AVERAGE_FILLING_RATE",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: "AVG Fillup Rate",
      visible: true,
      sortKey: "AVERAGE_FILLING_RATE",
    },

    {
      id: "LICENCE_PLATE_ID",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Vehicle",
      visible: true,
      sortKey: "LICENCE_PLATE_ID",
    },

    {
      id: "SENSOR_ID",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "SENSOR_ID",
      visible: true,
      sortKey: "SENSOR_ID",
    },

    // {
    //   id: 'actions',
    //   numeric: true,
    //   sortable: false,
    //   disablePadding: false,
    //   label: 'Actions',
    //   visible: true

    // }
  ]);

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo(0, document.body.scrollHeight);
    }, 1000);
  }, []);

  const handleClose = () => {
    setDetailed(false);
  };
  const scrollToLeft = () => {
    tableRef.current.scrollLeft += 900;
  };
  const handleClickContainer = (row) => {
    setToggle(!toggle);

    dispatch(getDataFromClickedContainer({ row, toggle }));
  };
  return (
    <Box p={"4px"}>
      <Box
        position={"relative"}
        p={"4px 69px 4px 15px"}
        borderRadius={"11px"}
        boxShadow={" 0px 10px 35px rgba(56, 71, 109, 0.075)"}
        border={"1px solid #CED3FF"}
        overflow={"hidden"}
      >
        <TableContainer sx={{ maxHeight: 440 }} ref={tableRef}>
          <Box position="absolute" right={0} top={0} zIndex={5}>
            <IconButton onClick={handleClose}>
              <Close style={{ fill: "#000" }} fontSize={"small"} />
            </IconButton>
          </Box>
          <Box position="absolute" right={24} top={37} zIndex={5}>
            <IconButton onClick={scrollToLeft}>
              <KeyboardArrowRight style={{ fill: "#A1A5B7" }} />
            </IconButton>
          </Box>

          <Table
            sx={{ minWidth: 500 }}
            aria-labelledby="tableTitle"
            size={"medium"}
            key={10}
            stickyHeader
          >
            <TableHead>
              <TableRow>
                {headCells.map((head) =>
                  head?.id === "WORK_PLAN" ? (
                    <TableCell
                      style={{
                        borderBottom: "4px solid #B5B5C3",
                        borderBottomLeftRadius: "3px",
                      }}
                      key={head?.id}
                    >
                      <StyledTypo sx={{ whiteSpace: "nowrap" }}>
                        {" "}
                        {head?.label}
                      </StyledTypo>
                    </TableCell>
                  ) : (
                    <TableCell
                      style={{ borderBottom: "1px solid #9BCAFA" }}
                      key={head?.id}
                    >
                      <StyledTypo> {head?.label}</StyledTypo>
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {detailedWorkplanReport &&
                detailedWorkplanReport.map((row, index) => {
                  return (
                    <TableRow hover onClick={() => handleClickContainer(row)}>
                      {headCells.map((head) =>
                        head?.id === "WORKPLAN_EXECUTED_DATE" ? (
                          <TableCell>
                            <StyledTypo1>
                              {executedData?.EXECUTION_DATE ?? "-"}
                            </StyledTypo1>
                          </TableCell>
                        ) : (
                          <TableCell>
                            <StyledTypo1>{row[head?.id] ?? "-"}</StyledTypo1>
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>
        <Box
          pt={"35px"}
          pb={"10px"}
          pr={"10px"}
          display={"flex"}
          justifyContent={"space-between"}
        >
          <Box>
            <Pagination
              onChange={handleChange}
              renderItem={(params) => (
                <PaginationItem {...params} size="small" />
              )}
              color="primary"
              count={Math.ceil(totalCount / 10)}
            />
          </Box>
          <Box display={"flex"} alignItems={"center"} gap={"20px"}>
            <Button
              variant={"contained"}
              color="inherit"
              endIcon={<DownloadIcon />}
              onClick={() => generateDoc()}
              disabled={loading || pendingTask}
              
            >
              {pendingTask ? "Generating" : translate("Save_as_CSV")}{" "}
            </Button>

            <Share reportType={"detailed"} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default DetailedWorkpanReport;
