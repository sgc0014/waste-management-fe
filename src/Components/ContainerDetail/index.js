import { useState, useEffect, useCallback } from "react";
import { DeleteOutline } from "@mui/icons-material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Box, Divider, SvgIcon, styled } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import moment from "moment-timezone";
import PropTypes from "prop-types";
import * as React from "react";
import { Card } from "react-bootstrap";

import ReactFC from "react-fusioncharts";
import printer from "../../assets/images/printer.svg";
import fileExcel from "../../assets/images/file-excel.svg";
import email from "../../assets/images/email.svg";

import { ContainerDetailsChart } from "./components/ContainerDetailsChart";
import { useDispatch, useSelector } from "react-redux";
import { getGraphDetails } from "@/Redux/Action/mapAction";

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#1C1536",
  textTransform: "uppercase",
  fontSize: "12px",
  fontWeight: 400,
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#CECCDB",
  fontSize: "14px",
}));
const StyledTypo3 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#707070",
  fontSize: "11px",
}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#363636",
  fontSize: "12px",
  fontWeight: 500,
}));
const StyledTypo4 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  cursor: "pointer",
  fontSize: "12px",
}));
function SimpleDialog(props) {
  const dispatch = useDispatch();
  const { graphData } = useSelector((state) => state.mapReducer);
  const { onClose, open, openDialog: containerData } = props;
  const [period, setPeriod] = useState("week" );

  useEffect(() => {
    if (containerData) {
      console.log('containerData', containerData)
      const id = containerData?.container_id ?? containerData?.CONTAINER_ID;
      dispatch(getGraphDetails(id, period));
    }

  }, [containerData?.container_id, period]);

  const handleClose = () => {
    onClose();
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };

  const handlePeriodChange = (value) => {
    setPeriod(value);
  };
  return (
    <Dialog components={"card"} onClose={handleClose} open={open}>
      <Card>
        <Box p={"20px 30px"} display={"flex"} gap={"10px"} alignItems={"start"}>
          <Box width={"300px"}>
            <Box pb={"30px"}>
              <Typography>Container details</Typography>
            </Box>

            <Box>
              <Box display={"flex"} mb={"10px"} alignItems={"center"}>
                <DeleteOutline />{" "}
                <StyledTypo>{containerData?.container_id ?? "-"}</StyledTypo>
              </Box>
              <Box display={"flex"} alignItems={"center"}>
                <LocationOnIcon />{" "}
                <StyledTypo>
                  {containerData?.CONTAINER_ADDRESS ?? "-"}
                </StyledTypo>
              </Box>
            </Box>

            <Box mt={"20px"}>
              <Box display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Fullness</StyledTypo1>
                <StyledTypo2
                  sx={{
                    color: (theme) =>
                      containerData?.ACTUAL_VOLUME >= 90
                        ? theme.palette.error.main
                        : containerData?.ACTUAL_VOLUME === 0
                          ? "#1CB000"
                          : "#FFBC51",
                  }}
                >
                  {Math.round(containerData?.ACTUAL_VOLUME)}%
                </StyledTypo2>
              </Box>
              {/* <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Last serviced time</StyledTypo1>
                <StyledTypo2>
                  {moment(containerData?.CREATED_AT_DATE)
                    .tz("Israel")
                    .format("LT ddd, MMM DD") ?? "-"}
                </StyledTypo2>
              </Box> */}
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Last updated</StyledTypo1>
                <StyledTypo2>
                  {moment(containerData?.UPDATED_AT)
                    .tz("Israel")
                    .format("LT ddd, MMM DD") ?? "-"}
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Container type</StyledTypo1>
                <StyledTypo2>
                  {containerData?.CONTAINER_TYPE ?? "-"}
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Full Alarm</StyledTypo1>
                <StyledTypo2>
                  {containerData?.FULL_ALARM_THRESHOLD ?? "-"}
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Empty Alarm</StyledTypo1>
                <StyledTypo2>
                  {containerData?.EMPTY_ALARM_THRESHOLD ?? "-"}%
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Last Pickup</StyledTypo1>
                <StyledTypo2>
                  {containerData?.LAST_PICKUP_DATE ?? "-"}
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Driver Name</StyledTypo1>
                <StyledTypo2>{containerData?.DRIVER_NAME ?? "-"}</StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Collection Cause</StyledTypo1>
                <StyledTypo2>{containerData?.PICKUP_REASON ?? "-"}</StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Actual Weight</StyledTypo1>
                <StyledTypo2>
                  {containerData?.ACTUAL_WEIGHT ?? "-"}kg
                </StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Max Height</StyledTypo1>
                <StyledTypo2>{containerData?.TOTAL_HEIGHT ?? "-"}m</StyledTypo2>
              </Box>
              <Box mt={"15px"} display={"flex"} flexDirection={"column"}>
                <StyledTypo1>Max Weight</StyledTypo1>
                <StyledTypo2>
                  {containerData?.TOTAL_WEIGHT ?? "-"}kg
                </StyledTypo2>
              </Box>

              {/* <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Sampling interval
                </StyledTypo1>
                <StyledTypo2 >
                  15 min.
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Reporting interval
                </StyledTypo1>
                <StyledTypo2 >
                  18 hours
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Route profile
                </StyledTypo1>
                <StyledTypo2 >
                  Driving
                </StyledTypo2>
              </Box>
              <Box mt={'15px'} display={'flex'} flexDirection={'column'}>
                <StyledTypo1>
                  Mandatory pickup on
                </StyledTypo1>
                <StyledTypo2 >
                  N/A
                </StyledTypo2>
              </Box> */}
            </Box>
          </Box>
          <Box
            width={"400px"}

            sx={{ display: "flex", flexDirection: "column", gap: "1rem", flexGrow: "1" }}
          >
            <Box
              pb={"30px"}
              display={"flex"}
              gap={"15px"}
              alignItems={"start"}
              justifyContent={"space-between"}
            >
              <Box sx={{ display: "flex", gap: "10px" }}>
                <StyledTypo4
                  onClick={() => handlePeriodChange("week")}
                  sx={{ color: `${period === "week" && "#7D5AF9"}` }}
                >
                  Week
                </StyledTypo4>
                <StyledTypo4
                  onClick={() => handlePeriodChange("month")}
                  sx={{ color: `${period === "month" && "#7D5AF9"}` }}
                >
                  Month
                </StyledTypo4>
                <StyledTypo4
                  onClick={() => handlePeriodChange("year")}
                  sx={{ color: `${period === "year" && "#7D5AF9"}` }}
                >
                  Year
                </StyledTypo4>
              </Box>
              {/* <Box display={"flex"} gap={"15px"} alignItems={"start"}>
                <Typography fontSize={"10px"}>Export as</Typography>

                <img src={fileExcel} style={{ cursor: "pointer" }} />
                <img src={printer} style={{ cursor: "pointer" }} />
                <img src={email} style={{ cursor: "pointer" }} />
              </Box> */}
            </Box>
            <Box
              pb={"30px"}
              mb={"30px"}
              sx={{
                height: "300px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {/* <TimeSeriesGraph /> */}
              <ContainerDetailsChart />
            </Box>
            <Box>

              <div style={{ maxHeight: "300px", overflowY: "scroll" }}>
                <Box display={"flex"} alignItems={"center"} gap="10px">
                  <Box width={"33%"}>
                    <StyledTypo3>Time of reading</StyledTypo3>
                  </Box>
                  <Box width={"33%"}>
                    <StyledTypo3>Fill level</StyledTypo3>
                  </Box>
                  <Box width={"33%"}>
                    <StyledTypo3>Temperature</StyledTypo3>
                  </Box>
                </Box>

                {graphData?.map((row) => {
                  return (
                    <>
                      <Box
                        pt={"10px"}
                        display={"flex"}
                        alignItems={"center"}
                        gap="10px"
                      >
                        <Box width={"33%"}>
                          <StyledTypo2>{row?.LABEL}</StyledTypo2>
                        </Box>
                        <Box width={"33%"}>
                          <StyledTypo2>{row?.ACTUAL_VOLUME}</StyledTypo2>
                        </Box>
                        <Box width={"33%"}>
                          <StyledTypo2>
                            {" "}
                            {row?.TEMPERATURE} <sup>0</sup>C
                          </StyledTypo2>
                        </Box>
                      </Box>
                      <Divider />
                    </>
                  );
                })}
              </div>
            </Box>
          </Box>
        </Box>
      </Card>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired,
};

export default function Detail({ openDialog, setOpenDialog, noBtn = false }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (setOpenDialog) {
      setOpen(openDialog);
    }
  }, [openDialog]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value) => {
    setOpen(false);
    setOpenDialog && setOpenDialog(false);
  };

  return (
    <div>
      {!noBtn && (
        <Button onClick={handleClickOpen} color="secondary" variant="contained">
          See more
        </Button>
      )}
      <SimpleDialog openDialog={openDialog} open={open} onClose={handleClose} />
    </div>
  );
}
