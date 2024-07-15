import { setAllFilter, setFilterControl } from "@/Redux/Action/filterAction";
import { CheckCircle, Close, Search } from "@mui/icons-material";
import {
  Box,
  Chip,
  IconButton,
  Tooltip,
  Typography,
  InputAdornment,
  TextField,
  Collapse,
} from "@mui/material";
import { styled } from "@mui/system";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DriverName from "./DriverName";
import VehiclesComp from "./Vehicles";
import { translate } from "@/helpers/common";
import { fetchWorkplanLimited } from "@/Redux/Action/workplanAction";

const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? theme.palette.primary.main : "#fff",
  color: active ? "#fff" : "#7E8299",
  border: active
    ? `1px solid ${theme.palette.primary.main}`
    : `1px solid black`,
  height: "36px",
  minWidth: "86px",
  "&&:hover": {
    background: active ? theme.palette.primary.main : "#fff",
  },
  "&&:focus": {
    background: active ? theme.palette.primary.main : "#fff",
  },
}));
const StyledChip1 = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background: active ? theme.palette.primary.main : "transparent",
  color: active ? "#fff" : "#7E8299",
  border: active
    ? `1px solid ${theme.palette.primary.main}`
    : `1px solid transparent`,
  height: "36px",
  minWidth: "86px",
}));
const StyledChip3 = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme, active }) => ({
  background:"transparent",
  color:active ? theme.palette.primary.main : '#7E8299',
  border:  `1px solid transparent`,
  height: "36px",
  minWidth: "86px",
  fontWeight:'500',
  "&&:hover": {
    background: 'transparent',
  },
  "&&:focus": {
    background: 'transparent',
  },
}));
const Typography1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600,
}));
const Typography3 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "36px",
}));
function Destinations({
  stateDashboardType,
  stateGroupBy,
  setStateGroupBy,
  selectedVechile,
  setSelectedVechile,
}) {
  const dispatch = useDispatch();
  const {
    filterBy,
    input3FilterBy,
    truckWeightFilterBy,
    containerFilterBy,
    filterControl: {
      average,
      totalVechile,
      vechilePerformance,
      driverPerformance,
    },
    inputVechiles,
    input4Vechiles,
    input2Vechiles,
    truckWeightVechiles,
    selectedWorkplan,
    selectedWorkplanId,
    workplanMode,
    workplanPlanned,
  } = useSelector((state) => state.filterReducer);
  const { allWorkplanList } = useSelector((state) => state.workplanReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);

  const [active, setActive] = useState(workplanMode && stateDashboardType === 'container' ? 'Workplan' : 'Geographic Analysis');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (
      active === "Workplan" &&
      allWorkplanList &&
      allWorkplanList.length === 0
    ) {
      dispatch(fetchWorkplanLimited());
    }
  }, [active]);

  const filterByList =
    stateDashboardType === "truck"
      ? filterBy
      : stateDashboardType === "input3"
      ? input3FilterBy
      : stateDashboardType === "weightDisposal"
      ? truckWeightFilterBy
      : containerFilterBy;

  const [options, setOptions] = useState([]);

  useEffect(() => {
    let allOptions =
      stateDashboardType === "truck" || stateDashboardType === "input3"
        ? [
            { name: "Geographic Analysis", value: "geographic" },
            { name: "Vehicle/Truck Analysis", value: "vehicle" },
            { name: "Vehicle/Licence Plate", value: "vehicle_list" },
          ]
        : stateDashboardType === 'weightDisposal'
        ? [{ name:'Geographic Analysis', value: 'geographic' }]
        : stateDashboardType === 'input4'? 
        [
          { name:'Geographic Analysis', value: 'geographic' },
          { name: 'Vehicle/Truck Analysis', value: 'vehicle' },
          { name: 'Vehicle/Licence Plate', value: 'vehicle_list' },
          { name: 'Driver Analysis', value: 'driver' },
          { name: 'Driver', value: 'driver_list' },

        ]:
        [
            { name:'Geographic Analysis', value: 'geographic' },
            { name: 'Vehicle/Truck Analysis', value: 'vehicle' },
            { name: 'Vehicle/Licence Plate', value: 'vehicle_list' },
            { name: 'Driver Analysis', value: 'driver' },
            { name: 'Driver', value: 'driver_list' },
            { name: 'Workplan', value: 'workplan_list' },

          ];
    setOptions(allOptions);
  }, [stateDashboardType]);

  useEffect(() => {
    if(workplanMode && stateDashboardType === 'container'){

      setActive('Workplan')
    }else{

      setActive(options[0]?.name);
    }
  }, [stateDashboardType, options, workplanMode]);


  const measureOptions = [
    {
      name: "average",
      value: average,
      label: "Average",
    },
    {
      name: "totalVechile",
      value: totalVechile,
      label: "Total Vehicle",
    },
    {
      name: "vechilePerformance",
      value: vechilePerformance,
      label: "Vehicle Performance",
    },
  ];
  const measureOptions1 = [
    {
      name: "average",
      value: average,
      label: "Average",
    },

    {
      name: "driverPerformance",
      value: driverPerformance,
      label: "Driver Performance",
    },
    {
      name: "vechilePerformance",
      value: vechilePerformance,
      label: "Vehicle Performance",
    },
  ];


  return (
    <Box>
      <Box margin={"12px 0"}>
        <Typography1>{translate("Data View")}</Typography1>
      </Box>
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems={"center"}
        gap={"10px"}
        mb={"15px"}
      >
        <Box
          display="flex"
          alignItems="center"
          gap={"5px"}
          maxWidth={"100%"}
          overflow="auto"
          margin={"12px 0"}
          flexWrap={"wrap"}
        >
          {options.map((d) =>
            d?.name === "Workplan" && active === d?.name ? (
              <Collapse orientation="horizontal" in={true} collapsedSize={100}>
                <Box sx={{ border: "1px solid black" }} borderRadius={"21px"}>
                  <StyledChip1
                    label={translate(d?.name)}
                    active={
                      active === d?.name 
                    }
                    onClick={() => {
                      setActive(d?.name);

                      dispatch(
                        setAllFilter({
                          activeDataView: d?.name,
                        })
                      );
                      if (d?.name === "Workplan") {
                        dispatch(
                          setAllFilter({
                            workplanMode: true,
                          })
                        );
                     
                      } else {
                        dispatch(
                          setAllFilter({
                            workplanMode: false,
                          })
                        );
                      }
                    }}
                  />
                  <StyledChip3
                    label={translate("Planned")}
                    active={workplanPlanned.includes("planned")}
                    onClick={() => {
                      setActive(d?.name);

                      dispatch(
                        setAllFilter({
                          activeDataView: d?.name,
                        })
                      );
                      dispatch(
                        setAllFilter({
                          workplanPlanned: ["planned"],
                        })
                      );
                    }}
                  />
                  <StyledChip3
                    label={translate("Unplanned")}
                    active={workplanPlanned.includes("unplanned")}
                    onClick={() => {
                      setActive(d?.name);

                      dispatch(
                        setAllFilter({
                          activeDataView: d?.name,
                        })
                      );
                      dispatch(
                        setAllFilter({
                          workplanPlanned: ["unplanned"],
                        })
                      );
                    }}
                  />
                   <StyledChip3
                    label={translate("All")}
                    active={workplanPlanned.includes("all")}
                    onClick={() => {
                      setActive(d?.name);

                      dispatch(
                        setAllFilter({
                          activeDataView: d?.name,
                        })
                      );
                      dispatch(
                        setAllFilter({
                          workplanPlanned: ["all"],
                        })
                      );
                    }}
                  />
                </Box>
              </Collapse>
            ) : (
              <StyledChip
                label={translate(d?.name)}
                active={active === d?.name}
                onClick={() => {
                  setActive(d?.name);

                  dispatch(
                    setAllFilter({
                      activeDataView: d?.name,
                    })
                  );
                  if (d?.name === "Workplan") {
                    dispatch(
                      setAllFilter({
                        workplanMode: true,
                      })
                    );
                  } else {
                    dispatch(
                      setAllFilter({
                        workplanMode: false,
                      })
                    );
                  }
                }}
              />
            )
          )}
        </Box>
        <TextField
          sx={{ maxWidth: "160px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            style: {
              height: "33px",
            },
          }}
          placeholder={translate("Search")}
        />
      </Box>
{console.log('active',active)}
      <Box>
        {active === "Vehicle/Licence Plate" ? (
          <VehiclesComp
            options={
              stateDashboardType === "truck"
                ? input2Vechiles
                : stateDashboardType === "input4"
                ? input4Vechiles
                : stateDashboardType === "input3"
                ? inputVechiles
                : truckWeightVechiles
            }
            selectedVechile={selectedVechile}
            setSelectedVechile={setSelectedVechile}
            search={search}
            setSearch={setSearch}
          />
        ) : active === "Driver/Name" ? (
          <DriverName search={search} setSearch={setSearch} />
        ) : active === "Workplan" ? (
          <Box
            display={"flex"}
            flexWrap={"wrap"}
            alignItems={"center"}
            gap={"8px"}
            maxHeight={"120px"}
            overflow={"auto"}
            maxWidth={"820px"}
          >
            {allWorkplanList
              .filter((el) =>
                el?.name?.toLowerCase().includes(search.toLowerCase())
              )
              .map((item) => {
                let selected = selectedWorkplan?.includes(item?.name);
                return (
                  <Box key={item?.id} sx={{ cursor: "pointer" }}>
                    <Box
                      display="flex"
                      justifyContent={"center"}
                      alignItems="center"
                      width="94px"
                      borderRadius={"12px"}
                      height="94px"
                      bgcolor="#F8F8F8"
                      position="relative"
                      margin={"0 auto"}
                      sx={{
                        border: selected ? "1px solid " : "none",
                        borderColor: selected ? "success.main" : "none",
                      }}
                      onClick={() => {
                        if (selected) {
                          dispatch(
                            setAllFilter({
                              selectedWorkplan: selectedWorkplan.filter(
                                (d) =>d !== item?.name
                              ),
                              selectedWorkplanId: selectedWorkplanId.filter(
                                (d) =>d !== String(item?.id)
                              ),
                            })
                          );
                          return;
                        }
                        dispatch(
                          setAllFilter({
                            selectedWorkplan: [...selectedWorkplan, String(item?.name)],
                            selectedWorkplanId: [...selectedWorkplanId, String(item?.id)],
                          })
                        );
                      }}
                    >
                      <Typography3
                        color={selected ? "success.main" : "black"}
                        variant="body1"
                      >
                        {item?.name.slice(0, 2).toUpperCase()}
                      </Typography3>
                      {selected && (
                        <CheckCircle
                          sx={{
                            color: "success.main",
                            position: "absolute",
                            bottom: "6px",
                            right: "4px",
                          }}
                        />
                      )}
                      {selected && (
                        <IconButton
                          sx={{
                            position: "absolute",
                            top: "2px",
                            right: "2px",
                            bgcolor: "#E6E6E6",
                          }}
                        >
                          <Close
                            sx={{
                              color: "text.primary",
                              fontSize: "12px",
                            }}
                          />
                        </IconButton>
                      )}
                    </Box>
                    <Tooltip title={item.name}>
                      <Typography
                        color={selected ? "success.main" : "black"}
                        sx={{
                          fontSize: "12px",
                          maxWidth: "97px",
                          margin: "0 auto",
                        }}
                      >
                        {item?.name?.slice(0, 12)}{" "}
                        {item?.name.length >= 12 ? "..." : ""}
                      </Typography>
                    </Tooltip>
                  </Box>
                );
              })}
          </Box>
        ) : (
          <Box
            display={"flex"}
            flexWrap={"wrap"}
            alignItems={"center"}
            gap={"8px"}
            maxHeight={"189px"}
            overflow={"auto"}
            maxWidth={"820px"}
          >
            {filterByList
              .filter(
                (el) =>
                  el?.name?.toLowerCase().includes(search.toLowerCase()) &&
                  (active === "Geographic Analysis"
                    ? !el?.name.includes("Vehicle") &&
                      !el?.name.includes("Driver") //remove vehile and driver from list if geographic selected
                    : active === "Vehicle/Truck Analysis"
                    ? el?.name.includes("Vehicle")
                    : active === "Driver/Track Analysis"
                    ? el?.name.includes("Driver")
                    : false)
              )
              .map((item) => {
                let selected = stateGroupBy?.name === item?.name;
                return (
                  <Box key={item?.id} sx={{ cursor: "pointer" }}>
                    <Box
                      display="flex"
                      justifyContent={"center"}
                      alignItems="center"
                      width="94px"
                      borderRadius={"12px"}
                      height="94px"
                      bgcolor="#F8F8F8"
                      position="relative"
                      margin={"0 auto"}
                      sx={{
                        border: selected ? "1px solid " : "none",
                        borderColor: selected ? "success.main" : "none",
                      }}
                      onClick={() => {
                        setStateGroupBy(item);
                      }}
                    >
                      <Typography3
                        color={selected ? "success.main" : "black"}
                        variant="body1"
                      >
                        {item?.name.slice(0, 2).toUpperCase()}
                      </Typography3>
                      {selected && (
                        <CheckCircle
                          sx={{
                            color: "success.main",
                            position: "absolute",
                            bottom: "6px",
                            right: "4px",
                          }}
                        />
                      )}
                      {selected && (
                        <IconButton
                          sx={{
                            position: "absolute",
                            top: "2px",
                            right: "2px",
                            bgcolor: "#E6E6E6",
                          }}
                        >
                          <Close
                            sx={{
                              color: "text.primary",
                              fontSize: "12px",
                            }}
                          />
                        </IconButton>
                      )}
                    </Box>
                    <Tooltip title={item.name}>
                      <Typography
                        color={selected ? "success.main" : "black"}
                        sx={{
                          fontSize: "12px",
                          maxWidth: "97px",
                          margin: "0 auto",
                        }}
                      >
                        {item?.name?.slice(0, 12)}{" "}
                        {item?.name.length >= 12 ? "..." : ""}
                      </Typography>
                    </Tooltip>
                  </Box>
                );
              })}
          </Box>
        )}
      </Box>
      <Box>
        <Box margin={"12px 0"}>
          <Typography1>{translate("Statistics Trend")}</Typography1>
        </Box>
        <Box display="flex" alignItems="center" gap={"5px"}>
          {stateDashboardType === "container"
            ? measureOptions1.map((option) => (
                <StyledChip
                  label={translate(option.label)}
                  active={option.value}
                  onClick={() => {
                    dispatch(
                      setFilterControl({
                        [option.name]: !option.value,
                      })
                    );
                  }}
                />
              ))
            : measureOptions.map((option) => (
                <StyledChip
                  label={translate(option.label)}
                  active={option.value}
                  onClick={() => {
                    dispatch(
                      setFilterControl({
                        [option.name]: !option.value,
                      })
                    );
                  }}
                />
              ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Destinations;
