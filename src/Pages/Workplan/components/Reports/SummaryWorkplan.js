import {
  Box,
  Button,
  Collapse,
  FormControlLabel,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled,
} from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DetailedWorkplan from "./DetailedWorkplan";
import DownloadIcon from "@mui/icons-material/Download";
import ShareIcon from "@mui/icons-material/Share";
import {
  KeyboardArrowDown,
  KeyboardArrowUp,
  Search,
} from "@mui/icons-material";
import { getSummaryDownloadData, onDownloadSummary } from "@/Redux/Action/workplanAction";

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

function SummaryWorkpanReport({ detailed, setDetailed }) {
  const dispatch = useDispatch();
  const {
    summary: { summaryWorkplanReport },
    summaryDownloadData
  } = useSelector((state) => state.workplanReducer);



  React.useEffect(()=>{
    const link = document.createElement('a');

    // Set the URL of the file you want to download
    link.href = summaryDownloadData?.path;
  
    // Set the filename for the downloaded file
    link.download = 'filename.pdf';
  
    // Simulate a click event on the link
    link.click();

  },[summaryDownloadData])
 

  const [headCells, setHeadCells] = React.useState([
    {
      id: "WORK_PLAN_NAME",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Work Plan Name",
      visible: true,
      sortKey: "WORK_PLAN_NAME",
    },

    {
      id: "DATES",
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: "Execution Date",
      visible: true,
      sortKey: "DATES",
    },
    {
      id: "CITY",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: "Work Plan Area",
      visible: true,
      sortKey: "CITY",
    },

    {
      id: "DRIVER",
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: "DRIVER",
      visible: true,
      sortKey: "DRIVER",
    },
    {
      id: "LICENCE_PLATE",
      numeric: true,
      disablePadding: false,
      sortable: true,
      label: "Vehicle",
      visible: true,
      sortKey: "LICENCE_PLATE",
    },
    {
      id: "TOTAL_WORKPLAN_CONTAINERS",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Total Plan Containers",
      visible: true,
      sortKey: "TOTAL_WORKPLAN_CONTAINERS",
    },

    {
      id: "TOTAL_COLLECTED",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: "Total Planned Collected",
      visible: true,
      sortKey: "TOTAL_COLLECTED",
    },
    {
      id: "TOTAL_NOT_COLLECTED",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: "Total Planned Not Collected",
      visible: true,
      sortKey: "TOTAL_NOT_COLLECTED",
    },
    {
      id: "TOTAL_UNPLANNED_COLLECTED",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Total Unplanned Collected",
      visible: true,
      sortKey: "TOTAL_UNPLANNED_COLLECTED",
    },
    {
      id: "TOTAL_OVERALL_COLLECTED",
      numeric: true,
      disablePadding: false,
      sortable: false,
      label: "Total Planned & Unplanned Collected",
      visible: true,
      sortKey: "TOTAL_OVERALL_COLLECTED",
    },

    {
      id: "actions",
      numeric: true,
      sortable: false,
      disablePadding: false,
      label: "Detailed Report",
      visible: true,
    },
  ]);
  const handleOpen = () => {
    setDetailed((prev) => !prev);
   
  };

  return (
    <Box>
      <TableContainer>
        <Table
          sx={{ minWidth: 500 }}
          aria-labelledby="tableTitle"
          size={"medium"}
          key={10}
        >
          <TableHead>
            <TableRow>
              {headCells.map((head) => (
                <TableCell key={head?.id}>
                  <StyledTypo> {head?.label}</StyledTypo>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {summaryWorkplanReport &&
              summaryWorkplanReport.map((row, index) => {
                return (
                  <TableRow hover>
                    {headCells.map((head) =>
                      head?.id === "actions" ? (
                        <TableCell sx={{ borderBottom: "none" }}>
                          <Box
                            display={"flex"}
                            alignItems={"center"}
                            gap={"8px"}
                          >
                            <Button
                              onClick={handleOpen}
                              color="primary"
                              variant="contained"
                            >
                              <Search />
                            </Button>
                            {detailed ? (
                              <KeyboardArrowDown fontSize={"small"} />
                            ) : (
                              <KeyboardArrowUp fontSize={"small"} />
                            )}
                          </Box>
                        </TableCell>
                      ) : (
                        <TableCell sx={{ borderBottom: "none" }}>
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

      {
        <Collapse in={detailed}>
          <DetailedWorkplan setDetailed={setDetailed} />
        </Collapse>
      }

      <Box
        display={"flex"}
        alignItems={"center"}
        gap={"10px"}
        justifyContent={"flex-end"}
        margin={"10px"}
      >
        <Button
          variant={"contained"}
          color="inherit"
          endIcon={<DownloadIcon />}
          onClick={()=>dispatch(onDownloadSummary())}
        >
          Download
        </Button>
        <Button variant={"contained"} color="success" endIcon={<ShareIcon />}>
          Share
        </Button>
      </Box>
    </Box>
  );
}

export default SummaryWorkpanReport;
