import { Grid, Card, Box, Typography, styled, Button } from "@mui/material";

import React from "react";
import { FilterAlt } from "@mui/icons-material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Label,
} from "recharts";
import Switch from "@mui/material/Switch";
import { Popover, IconButton } from "@mui/material";
import truck1Svg from "../../../../assets/images/truck1Svg.svg";
import groupSvg from "../../../../assets/images/groupsPeople.svg";
import locationOnSvg from "../../../../assets/images/location_on.svg";
import groupDarkSvg from "../../../../assets/images/groupPeopleDark.svg";
import locationOnLightSvg from "../../../../assets/images/location_onLight.svg";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchWorkplanDetails,
  fetchWorkplanDetailsStart,
  fetchWorkplanPerformance,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";

import GroupsIcon from "@mui/icons-material/Groups";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { FillButton } from "@/Components/Buttons";
import { translate } from "@/helpers/common";

const StyledSwitch = styled(Switch)(({ checked, theme }) => ({
  "&  .MuiSwitch-thumb": {
    color: checked ? "#19AEFF" : "#E01943",
    height: "20px",
    width: "20px",
  },

  "& .MuiSwitch-track": {
    border: "1.5px solid grey",
    padding: "0 20px",
    height: "23px",

    transform: "translateY(-4px)",
    borderRadius: "13px",
  },

  "&  .css-mggcot-MuiButtonBase-root-MuiSwitch-switchBase.Mui-checked": {
    transform: "translateX(25px)",
  },
}));

const StyledBox = styled((props) => {
  const { color, ...other } = props;
  return <Box {...other} />;
})(({ color, ...other }) => ({
  width: "20px",
  height: "20px",
  borderRadius: "50%",
  backgroundColor: color,
  flex: "0 0 auto",
}));
const StyledTypo1 = styled((props) => {
  const { active, ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "5px",
  fontSize: "10px",
}));
const StyledTypo = styled((props) => {
  const { active, checked, ...other } = props;
  return <Typography {...other} />;
})(({ active, checked, theme }) => ({
  color: active ? (checked ? "#19AEFF" : "#f86181") : "#CECCDB",
  backgroundColor: active ? (checked ? "#B2F7FF" : "#FFD8E0") : "transparent",
  fontSize: "12px",
  borderRadius: "5px",
  cursor: "pointer",
  padding: "5px 7px",
}));

export const PerformanceGraph = () => {
  const dispatch = useDispatch();
  const [checked, setChecked] = React.useState(false);

  const sampleData = [
    { name: "Mon", value: "34" },
    { name: "Tue", value: "45" },
    { name: "Wed", value: "12" },
    { name: "Thu", value: "98" },
    { name: "Fri", value: "63" },
    { name: "Sat", value: "27" },
    { name: "Sun", value: "81" },
  ];
  const sampleDataPie = [
    { name: "a", value: 34 },
    { name: "b", value: 45 },
    { name: "c", value: 12 },
  ];
  const colors = ["#657798", "#6395F9", "#62DAAB"];

  const [lineGrEl, setAnchorlineGrEl] = React.useState(null);
  const [pieGrEl, setAnchorpieGrEl] = React.useState(null);
  const [whereEl, setAnchorWhereEl] = React.useState(null);
  const [performanceBy, setPerformanceBy] = React.useState("vehicle");
  const lineOpen = Boolean(lineGrEl);
  const pieOpen = Boolean(pieGrEl);
  const whereOpen = Boolean(whereEl);

  const handleLineClick = (event) => {
    setAnchorlineGrEl(event.currentTarget);
  };

  const handleLineClose = () => {
    setAnchorlineGrEl(null);
  };
  const handlePieClose = () => {
    setAnchorpieGrEl(null);
  };
  const handleWhereClose = () => {
    setAnchorWhereEl(null);
  };

  const handleSetGroupBy = (value) => {
    dispatch(
      setWorkplanAllFilter({
        performanceGroupBy: value,
      })
    );
    dispatch(fetchWorkplanPerformance());
  };

  const {
    performanceGroupBy,
    performanceData,
    performanceContainerCollection,
    driverList,
    selectedDriverGraph,
    selectedVehicleGraph,
    vehicleData,
    performanceContainerCount,
  } = useSelector((state) => state.workplanReducer);

  //To do vehicle addd to workplan reducer
  const { vechiles } = useSelector((state) => state.filterReducer);
  console.log("vechiles", vechiles);
  const handleChange = (event) => {
    dispatch(
      setWorkplanAllFilter({
        performanceContainerCollection: event.target.checked,
      })
    );
  };

  const convertedArray =
    vehicleData &&
    vehicleData.map((obj) => {
      const key = Object.keys(obj)[0]; // Get the first (and only) key in the object
      const value = obj[key]; // Get the corresponding value

      return { name: key, value: Math.ceil(value) };
    });

  console.log("convertedArray", convertedArray, vehicleData);

  const [selectedType, setSelectedType] = React.useState(null);

  const handleWhomClick = (event) => {
    setSelectedType("whom");
    setAnchorpieGrEl(event.currentTarget);
  };

  const handleWhereClick = (event) => {
    setSelectedType("where");
    setAnchorWhereEl(event.currentTarget);
  };

  return (
    <Grid container spacing={4}>
      {/* Pie chart */}
      <Grid sx={{}} xs={12} item>
        <Card>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              padding: " 10px 20px 0 20px",
            }}
          >
            <Box
              sx={{
                fontSize: "10px",
                backgroundColor:
                  selectedType === "where" ? "#9FA2B5" : "#F5F8FA",
                borderRadius: "5px",
                color: selectedType === "where" ? "#F5F8FA" : "#9FA2B5",
                height: "34px",
                display: "flex",
                alignItems: "center",
                gap: ".7rem",
                padding: "5px 7px",
                cursor: "pointer",
              }}
              onClick={handleWhereClick}
            >
              <img
                src={
                  selectedType === "where" ? locationOnLightSvg : locationOnSvg
                }
                alt="group"
              />
              {translate("Where")}
            </Box>
            <Popover
              id={"1"}
              open={whereOpen}
              anchorEl={whereEl}
              onClose={handleWhereClose}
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
                  marginRight: "3rem",

                  padding: "24px 2px 2px 19px",
                  width: "290px",
                },
              }}
            >
              <Box display={"flex"} flexDirection={"column"}>
                <Box
                  display={"flex"}
                  gap={"10px"}
                  alignItems={"center"}
                  p={"5px 9px 10px 0"}
                ></Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
                >
                  <Typography
                    onClick={() => setPerformanceBy("cities")}
                    sx={{
                      color: performanceBy === "cities" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Cities")} Cities ({vechiles?.length ?? 0})
                  </Typography>
                  <Typography
                    onClick={() => setPerformanceBy("zones")}
                    sx={{
                      color: performanceBy === "zones" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Zones")} ({driverList?.length ?? 0})
                  </Typography>
                  <Typography
                    onClick={() => setPerformanceBy("sites")}
                    sx={{
                      color: performanceBy === "sites" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Sites")} ({driverList?.length ?? 0})
                  </Typography>
                </Box>
                {/* options list  for vehicle and driver */}
                {performanceBy === "vehicle" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {vechiles &&
                      vechiles.map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedVehicleGraph.includes(driver)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedVehicleGraph: [
                                        ...selectedVehicleGraph,
                                        driver,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedVehicleGraph:
                                        selectedVehicleGraph.filter(
                                          (el) => el !== driver
                                        ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver ?? ""}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : performanceBy === "driver" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {driverList &&
                      driverList.map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedDriverGraph.includes(driver?.id)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph: [
                                        ...selectedDriverGraph,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph:
                                        selectedDriverGraph.filter(
                                          (el) => el?.id !== driver?.id
                                        ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.first_name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {driverList &&
                      driverList.map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedDriverGraph.includes(driver?.id)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph: [
                                        ...selectedDriverGraph,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph:
                                        selectedDriverGraph.filter(
                                          (el) => el?.id !== driver?.id
                                        ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.first_name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                )}

                <FillButton
                  onClick={() => {
                    dispatch(fetchWorkplanPerformance());
                  }}
                >
                  {translate("Show")}
                </FillButton>
              </Box>
            </Popover>
            <Box
              sx={{
                fontSize: "10px",
                backgroundColor:
                  selectedType === "whom" ? "#9FA2B5" : "#F5F8FA",
                color: selectedType === "whom" ? "#F5F8FA" : "#9FA2B5",
                borderRadius: "5px",
                height: "34px",
                display: "flex",
                marginLeft: "1rem",
                alignItems: "center",
                gap: ".7rem",
                padding: "5px 7px",
                cursor: "pointer",
              }}
              onClick={handleWhomClick}
            >
              <img
                src={selectedType === "whom" ? groupSvg : groupDarkSvg}
                alt="group"
              />
              {translate("Whom")}{" "}
            </Box>
            <Popover
              id={"1"}
              open={pieOpen}
              anchorEl={pieGrEl}
              onClose={handlePieClose}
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
                  marginRight: "3rem",

                  padding: "24px 2px 2px 19px",
                  width: "290px",
                },
              }}
            >
              <Box display={"flex"} flexDirection={"column"}>
                <Box
                  display={"flex"}
                  gap={"10px"}
                  alignItems={"center"}
                  p={"5px 9px 10px 0"}
                ></Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
                >
                  <Typography
                    onClick={() => setPerformanceBy("vehicle")}
                    sx={{
                      color: performanceBy === "vehicle" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Vehicle")} ({vechiles?.length ?? 0})
                  </Typography>
                  <Typography
                    onClick={() => setPerformanceBy("driver")}
                    sx={{
                      color: performanceBy === "driver" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Drivers")} ({driverList?.length ?? 0})
                  </Typography>
                  <Typography
                    onClick={() => setPerformanceBy("customer")}
                    sx={{
                      color: performanceBy === "customer" ? "#000" : "#AEAEB1",
                      cursor: "pointer",
                    }}
                  >
                    {translate("Customers")} ({driverList?.length ?? 0})
                  </Typography>
                </Box>
                {/* options list  for vehicle and driver */}
                {performanceBy === "vehicle" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {vechiles &&
                      vechiles.map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedVehicleGraph.includes(driver)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedVehicleGraph: [
                                        ...selectedVehicleGraph,
                                        driver,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedVehicleGraph:
                                        selectedVehicleGraph.filter(
                                          (el) => el !== driver
                                        ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver ?? ""}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : performanceBy === "driver" ? (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {driverList &&
                      driverList.map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedDriverGraph.includes(driver?.id)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph: [
                                        ...selectedDriverGraph,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph:
                                        selectedDriverGraph.filter(
                                          (el) => el?.id !== driver?.id
                                        ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.first_name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                ) : (
                  <Box
                    sx={{
                      marginTop: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      maxHeight: "200px",
                      paddingBottom: "10px",
                      overflow: "auto",
                    }}
                  >
                    {driverList &&
                      driverList.map((driver) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedDriverGraph.includes(driver?.id)}
                              onChange={(e, checked) => {
                                if (checked) {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph: [
                                        ...selectedDriverGraph,
                                        driver?.id,
                                      ],
                                    })
                                  );
                                } else {
                                  dispatch(
                                    setWorkplanAllFilter({
                                      selectedDriverGraph:
                                        selectedDriverGraph.filter(
                                          (el) => el?.id !== driver?.id
                                        ),
                                    })
                                  );
                                }
                              }}
                              color="success"
                              size="small"
                            />
                          }
                          label={
                            <Typography sx={{ fontSize: "12px" }}>
                              {driver?.first_name}
                            </Typography>
                          }
                        />
                      ))}
                  </Box>
                )}
                <FillButton
                  onClick={() => {
                    dispatch(fetchWorkplanPerformance());
                  }}
                >
                  {translate("Show")}
                </FillButton>
              </Box>
            </Popover>
          </Box>{" "}
          <Box
            sx={{
              width: "100%",
              height: "230px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
              padding: "20px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <img src={truck1Svg} alt="truck" />
              <Typography sx={{ fontSize: "20px" }}>
                {translate("Total Vehicles")}
              </Typography>
              <Typography sx={{ fontSize: "20px" }}>
                {" "}
                {vehicleData[0]?.TOTAL_VEHICLES ?? "-"}
              </Typography>
            </Box>
            <ResponsiveContainer height="100%">
              <PieChart>
                <Pie
                  data={convertedArray ? convertedArray : []}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={50}
                  fill="#f86181"
                  label
                >
                  {convertedArray &&
                    convertedArray.map((entry, index) => (
                      <Cell fill={colors[index % colors.length]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                alignItems: "start",
              }}
            >
              <StyledTypo1>
                <StyledBox color={"#657798"} />
                {vehicleData[0]?.COLLECTED_PERCENTAGE ?? "-"} %{" "}
                {translate("Collected")}
              </StyledTypo1>
              <StyledTypo1>
                <StyledBox color={"#6395F9"} />
                {vehicleData[0]?.SKIPPED_PERCENTAGE ?? "-"} %{" "}
                {translate("Skipped")}
              </StyledTypo1>
              <StyledTypo1>
                <StyledBox color={"#62DAAB"} />
                {vehicleData[0]?.MISSED_PERCENTAGE ?? "-"} %{" "}
                {translate("Missed")}
              </StyledTypo1>
              <StyledTypo1>
                <StyledBox color={"#DDB77F"} />
                {vehicleData[0]?.UNPLANNED_COLLECTED_PERCENTAGE ?? "-"} %
                {translate("Unplanned")}
              </StyledTypo1>
            </Box>
          </Box>
        </Card>
      </Grid>

      {/* Line chart */}
      <Grid sx={{ height: "356px" }} xs={12} item>
        <Card>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              gap: "7px",
              padding: " 10px  25px 0 25px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
              }}
            >
              <Typography sx={{ fontSize: "20px" }}>
                {translate("Performance")}
              </Typography>
              <Typography sx={{ color: "#CECCDB", fontSize: "12px" }}>
                {translate("Driver Name")}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <Typography
                sx={{
                  whiteSpace: "wrap",
                  fontSize: "12px",
                  color: checked ? "grey" : "#E01943",
                }}
              >
                {translate("Workplan Duration")}
              </Typography>
              <StyledSwitch
                checked={performanceContainerCollection}
                onChange={handleChange}
                inputProps={{ "aria-label": "controlled" }}
              />
              <Typography
                sx={{
                  whiteSpace: "wrap",
                  fontSize: "12px",
                  color: checked ? "#19AEFF" : "grey",
                }}
              >
                {translate("Collected Containers")}
              </Typography>
            </Box>
            <IconButton
              sx={{ background: (theme) => theme.palette.grey2.main }}
              onClick={handleLineClick}
            >
              <FilterAlt />
            </IconButton>
            <Popover
              id={"1"}
              open={lineOpen}
              anchorEl={lineGrEl}
              onClose={handleLineClose}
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
                  padding: "24px 2px 2px 19px",
                  width: "209px",
                },
              }}
            >
              <Box display={"flex"} flexDirection={"column"}>
                <Box
                  display={"flex"}
                  gap={"10px"}
                  alignItems={"center"}
                  p={"5px 19px 10px 0"}
                ></Box>
                Popover content here
              </Box>
            </Popover>
          </Box>{" "}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              padding: "0 25px",
            }}
          >
            <Typography sx={{ fontSize: "12px" }}>
              <span style={{ color: "#CECCDB" }}>{translate('Total')} :</span>{" "}
              <span>
                {performanceContainerCount ?? "-"} {translate("Containers")}
              </span>
            </Typography>
          </Box>
          <Box style={{ width: "100%", height: "270px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                width={730}
                height={250}
                data={
                  performanceData &&
                  performanceData.map((el) => ({
                    name: el?.LABEL,
                    value: el?.VALUE,
                  }))
                }
                margin={{ top: 35, right: 30, left: -10, bottom: 0 }}
                style={{ paddingTop: "5px", borderRadius: "5px" }}
              >
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={checked ? "#19AEFF" : "#f86181"}
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor={checked ? "#19AEFF" : "#f86181"}
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis
                  label={{
                    value: "Collection",
                    position: "top",
                    offset: 13,
                    style: {
                      transform: "translate(45px, -7px)",
                    },
                  }}
                  tick={{ fontSize: 10 }}
                />
                <CartesianGrid strokeDasharray="3 3" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={checked ? "#19AEFF" : "#f86181"}
                  fillOpacity={1}
                  fill="url(#colorUv)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              justifyContent: "center",
              marginY: 2,
            }}
          >
            <StyledTypo
              onClick={() => {
                handleSetGroupBy("week");
              }}
              active={performanceGroupBy === "week"}
              checked={checked}
            >
              {translate("Week")}{" "}
            </StyledTypo>
            <StyledTypo
              onClick={() => {
                handleSetGroupBy("month");
              }}
              active={performanceGroupBy === "month"}
              checked={false}
            >
              {translate("Month")}
            </StyledTypo>
            <StyledTypo
              onClick={() => {
                handleSetGroupBy("year");
              }}
              active={performanceGroupBy === "year"}
              checked={false}
            >
              {translate("Year")}
            </StyledTypo>
          </Box>
        </Card>
      </Grid>
    </Grid>
  );
};
