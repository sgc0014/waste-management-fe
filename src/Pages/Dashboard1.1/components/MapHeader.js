import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { useDispatch, useSelector } from "react-redux";

import {
  Button,
  Chip,
  Divider,
  List,
  ListItemText,
  Popover
} from "@mui/material";

import "./custom.css";

// import Test from '../../../assets/images/Marker.png';
import PopoverSearch from "@/Components/PopoverSearch";
import { resetFilterAndFilter } from "@/Redux/Action/filterAction";
import {
  FilterAlt,
  KeyboardArrowDown,
  KeyboardArrowUp
} from "@mui/icons-material";
import { useState } from "react";
import { translate } from "../../../helpers/common";

const StyledChip = styled((props) => {
  const { ...other } = props;
  return <Chip {...other} />;
})(({ theme }) => ({
  background: "#F8F8F8",
  color: "#fff",
  border: `1px solid #E9E9ED`,
  height: "36px",
}));
const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: "#7E8299",
  fontSize: "12px",
  lineHeight: "19.5px",
}));

export default function MapHeader() {
  const dispatch = useDispatch();
  const {
    stateMarkers,
    loading,
    cityPolygon,
    selectedCity,
    selectedSite,
    selectedRegion,
    selectedZone,
    selectedVechile,
    selectedDate,
    selectedMeasures,
    stateCluster,
    mapLoading,
    dashboardType,
    selectedContainerMeasures,
    containerMapResponse,
    zonePloygons,
    truckWeightEntranceMarker,
    truckWeightExitMarker,
    selectedContainers,
    containers,
    selectedCapacityOptions,
    selectBinPositionOptions,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectLiftStatusOptions,
    selectLiftTypeOptions,
    selectSerial,
    group_by,
    selectedVehicleWeight,
    selectContainerTypeOptions,
    selectedContainerFullnessOptions,
    selectedVehicleType,
    vechiles,
    inputVechiles,
    filterControl: {
      average,
      totalVechile,
      vechilePerformance,
      driverPerformance,
    },
    filterBy,
    input3FilterBy,
    truckWeightFilterBy,
    containerFilterBy,
  } = useSelector((state) => state.filterReducer);

  const { Cities } = useSelector((state) => state.cityReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);

  const getClassBasedOnDashboardType = () => {
    if (dashboardType === "truck") {
      return [
        { title: translate("Capacity"), value: selectedCapacityOptions },
        { title: translate("Position"), value: selectBinPositionOptions },
        { title: translate("Color"), value: selectBinColorOptions },
        { title: translate("Size"), value: selectBinSizeOptions },
        // { title: 'Lift Status', value: selectLiftStatusOptions },
        // { title: 'Lift Type', value: selectLiftTypeOptions }
      ];
    }
    if (dashboardType === "container") {
      return [
        { title: translate("Type"), value: selectContainerTypeOptions },
        {
          title: translate("Fullness"),
          value: selectedContainerFullnessOptions,
        },
      ];
    }
    if (dashboardType === "input3") {
      return [
        { title: translate("Color"), value: selectBinColorOptions },
        { title: translate("Serial"), value: selectSerial },
        { title: translate("Lift Status"), value: selectLiftStatusOptions },
        { title: translate("Lift Type"), value: selectLiftTypeOptions },
      ];
    }
    if (dashboardType === "weightDisposal") {
      return [
        { title: translate("Vehicle Type"), value: selectedVehicleType },
        { title: translate("Vehicle Weight"), value: selectedVehicleWeight },
      ];
    }

    return [];
  };
  const filterArr = (value, title, arr) => {
    if (value) {
      arr.push({ title: title, value: [] });
    } else {
      arr.filter((e) => e.title !== title);
    }
    return arr;
  };
  const getPerformance = () => {
    let arr = [];
    if (
      dashboardType === "truck" ||
      dashboardType === "input3" ||
      dashboardType === "weightDisposal"
    ) {
      filterArr(average, "Average", arr);
      filterArr(totalVechile, "Total", arr);
      filterArr(vechilePerformance, "Vehicle Performance", arr);
      return arr;
    }
    if (dashboardType === "container") {
      filterArr(average, "Average", arr);
      filterArr(driverPerformance, "Driver Performance", arr);
      filterArr(vechilePerformance, "Vehicle Performance", arr);
      return arr;
    }
    return arr;
  };

  const reset = () => {
    dispatch(resetFilterAndFilter());
  };

  const filterByList =
    dashboardType === "truck"
      ? filterBy
      : dashboardType === "input3"
      ? input3FilterBy
      : dashboardType === "weightDisposal"
      ? truckWeightFilterBy
      : containerFilterBy;
  return (
    <Box
      p={"12px"}
      display={"flex"}
      flexWrap={"wrap"}
      alignItems={"center"}
      gap={"5px"}
      sx={{}}
    >
      {/* Average */}
      {/* Total Vehicle */}

      <PopoverSearch
        title={translate("Vehicles")}
        selected={selectedVechile}
        subtitle={
          !!selectedVechile.length
            ? selectedVechile.length
            : dashboardType === "input3"
            ? inputVechiles.length
            : vechiles.length
        }
        value={dashboardType === "input3" ? inputVechiles : vechiles}
        onClick={(v) => {}}
      />

      {/* Vehicle Performance */}

      <PopoverSearch
        title={translate("Source")}
        subtitle={
          dashboardType === "truck"
            ? "Residential Containers"
            : dashboardType === "container"
            ? "Smart Dumpsters"
            : dashboardType === "input3"
            ? "Commercial Dumpster"
            : dashboardType === "weightDisposal"
            ? "Weight-Monitor Trucks"
            : ""
        }
        showSubtitle
        value={
          dashboardType === "container"
            ? containers
            : dashboardType === "input3"
            ? inputVechiles
            : vechiles
        }
        onClick={(v) => {}}
        selected={
          dashboardType === "container" ? selectedContainers : selectedVechile
        }
      />

      <WhatPopover
        title={translate("Class")}
        subtitle={getClassBasedOnDashboardType()
          .map((el) => el?.title)
          .join(" | ")}
        multiple
        showSubtitle
        multipleArr={getClassBasedOnDashboardType()}
      />

      <PopoverSearch
        title={translate("Measures")}
        value={
          group_by?.name === "City"
            ? Cities.map((e) => e?.name)
            : group_by?.name === "Vehicle"
            ? vechiles
            : group_by?.name === "Region"
            ? Region.map((e) => e?.name)
            : Sites.map((e) => e?.name)
        }
        selected={[group_by?.value]}
        subtitle={group_by?.name}
        showSubtitle
        onClick={(v) => {}}
      />

      <WhatPopover
        title={translate("Power Analytic")}
        subtitle={getPerformance()
          .map((el) => el?.title)
          .join(" | ")}
        value={selectedVechile}
        multiple
        showSubtitle
        multipleArr={getPerformance()}
      />

      <Box
        display={"inline-flex"}
        gap={"3px"}
        alignItems={"center"}
        onClick={reset}
        sx={{ cursor: "pointer", color: (theme) => theme.palette.grey3.main }}
      >
        <Typography fontSize={"12px"}>{translate("Clear Filters")}</Typography>
        <Button disableRipple sx={{ background: "#F5F8FA", minWidth: "35px" }}>
          <FilterAlt fontSize="small" style={{ fill: "#7E8299" }} />
        </Button>
      </Box>
    </Box>
  );
}

export const WhatPopover = ({
  title,
  value,
  multiple = false,
  multipleArr,
  subtitle,
  showSubtitle = false,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <Box display="flex" alignItems={"center"} gap={"2px"} flexDirection={"row"}>
      <StyledChip
        onClick={handleClick}
        label={
          <Box display={"inline-flex"} gap={"5px"} pt={"4px"}>
            <StyledTypo variant="body2" color="text.secondary">
              {translate(`${title}`)}
            </StyledTypo>
            {
              <StyledTypo
                style={{ fontWeight: 700 }}
                variant="body2"
                color="text.secondary"
              >
                {subtitle}
              </StyledTypo>
            }
            {open ? (
              <KeyboardArrowUp
                sx={{
                  paddingBottom: "3px",
                  marginLeft: "3px",
                  fill: (theme) => theme.palette.grey.dark,
                  color: (theme) => theme.palette.grey.dark,
                }}
              />
            ) : (
              <KeyboardArrowDown
                sx={{
                  paddingBottom: "3px",
                  marginLeft: "3px",
                  fill: (theme) => theme.palette.grey.dark,
                  color: (theme) => theme.palette.grey.dark,
                }}
              />
            )}
          </Box>
        }
      />
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 40,
          horizontal: "left",
        }}
        disableScrollLock={true}
      >
        <Box p={"10px"} minWidth={"233px"}>
          {!multiple ? (
            <>
              <Box p={"5px 0"}>
                <Typography level="h2" fontSize="md">
                  {showSubtitle ? subtitle : title}
                </Typography>
              </Box>
              <Divider />
              <List
                style={{ padding: "5px", maxHeight: "200px", overflow: "a" }}
              >
                {value &&
                  value.map((d) => (
                    <ListItemText style={{ padding: "2px 0" }}>
                      {d}
                    </ListItemText>
                  ))}
              </List>
            </>
          ) : (
            multipleArr.map((data) => (
              <>
                <Box key={data?.value} p={"5px 0"}>
                  <Typography level="h2" fontSize="md">
                    {data?.title}
                  </Typography>
                </Box>
                <Divider />
                <List
                  style={{
                    padding: "8px 5px 5px 21px",
                    maxHeight: "200px",
                    overflow: "a",
                    listStyle: "disc",
                  }}
                >
                  {data?.value &&
                    data?.value.map((d) => (
                      <li>
                        <ListItemText style={{ padding: "2px 0" }}>
                          {d}
                        </ListItemText>
                      </li>
                    ))}
                </List>
              </>
            ))
          )}
        </Box>
      </Popover>
    </Box>
  );
};


