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
  Popover,
  InputAdornment,
  ListItemButton,
  ListItemIcon,
  TextField,
  Tabs,
  Tab,
} from "@mui/material";

import "./custom.css";

// import Test from '../../../assets/images/Marker.png';
import PopoverSearch from "@/Components/PopoverSearch";
import {
  filterStart,
  resetFilterAndFilter,
  setAllFilter,
  setFilter,
  setFilterControl,
} from "@/Redux/Action/filterAction";
import {
  Check,
  FilterAlt,
  KeyboardArrowDown,
  KeyboardArrowUp,
  Search,
} from "@mui/icons-material";
import { useState } from "react";
import { translate } from "../../../helpers/common";
import { StyledTab, StyledTabs } from "@/Components/CustomTabs";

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
    capacityOptions,
    binPositionOptions,
    binColorOptions,
    binSizeOptions,
    containerFullnessOptions,
    serialsList,
    liftStatusOptions,
    liftTypeOptions,
    vehicleTypeWeightOptions,
    activeDataView,
    input2Vechiles,
    input4Vechiles,
    truckWeightVechiles

  } = useSelector((state) => state.filterReducer);
  const filterState = useSelector((state) => state.filterReducer);

  const { Cities } = useSelector((state) => state.cityReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);

  const getClassBasedOnDashboardType = () => {
    if (dashboardType === "truck") {
      return [
        {
          title: translate("Capacity"),
          selected: selectedCapacityOptions,
          value: capacityOptions,
          filterName: "selectedCapacityOptions",
        },
        {
          title: translate("Position"),
          selected: selectBinPositionOptions,
          value: binPositionOptions,
          filterName: "selectBinPositionOptions",
        },
        {
          title: translate("Color"),
          selected: selectBinColorOptions,
          value: binColorOptions,
          filterName: "selectBinColorOptions",
        },
        {
          title: translate("Size"),
          selected: selectBinSizeOptions,
          value: binSizeOptions,
          filterName: "selectBinSizeOptions",
        },
        {
          title: translate("Lift Status"),
          selected: selectLiftStatusOptions,
          value: liftStatusOptions,
          filterName: "selectLiftStatusOptions",
        },
        {
          title: translate("Lift Type"),
          selected: selectLiftTypeOptions,
          value: liftTypeOptions,
          filterName: "selectLiftTypeOptions",
          singleSelect: true,
        },
      ];
    }
    if (dashboardType === "container") {
      return [
        {
          title: translate("Type"),
          selected: selectContainerTypeOptions,
          value: [],
          filterName: "selectContainerTypeOptions",
        },
        {
          title: translate("Fill level"),
          selected: selectedContainerFullnessOptions,
          value: containerFullnessOptions,
          filterName: "selectedContainerFullnessOptions",
        },
      ];
    }
    if (dashboardType === "input3") {
      return [
        {
          title: translate("Color"),
          selected: selectBinColorOptions,
          value: binColorOptions,
          filterName: "selectBinColorOptions",
        },
        {
          title: translate("Serial"),
          selected: selectSerial,
          value: serialsList,
          filterName: "selectSerial",
        },
        {
          title: translate("Lift Status"),
          selected: selectLiftStatusOptions,
          value: liftStatusOptions,
          filterName: "selectLiftStatusOptions",
        },
        {
          title: translate("Lift Type"),
          selected: selectLiftTypeOptions,
          value: liftTypeOptions,
          filterName: "selectLiftTypeOptions",
          singleSelect: true,
        },
      ];
    }
    if (dashboardType === "input4") {
      return [
        {
          title: translate("Vehicle Type"),
          selected: selectedVehicleType,
          value: [],
          filterName: "selectedVehicleType",
        },
        {
          title: translate("Vehicle Weight"),
          selected: selectedVehicleWeight,
          value: vehicleTypeWeightOptions,
          filterName: "selectedVehicleWeight",
          singleSelect: true,
        },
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
      dashboardType === "input4"
    ) {
      arr = [
        {name:translate('Average'),value:average,fieldName:'average'},
        {name:translate('Total'),value:totalVechile,fieldName:'totalVechile'},
        {name:translate('Vehicle Performance'),value:vechilePerformance,fieldName:'vechilePerformance'}
      ]

      return arr;
    }
    if (dashboardType === "container") {
      arr = [
        {name:translate('Average'),value:average,fieldName:"average"},
        {name:translate('Driver Performance'),value:driverPerformance,fieldName:'driverPerformance'},
        {name:translate('Vehicle Performance'),value:vechilePerformance,fieldName:'vechilePerformance'}
      ]
    
      return arr;
    }
    return arr;
  };

  const getPerformanceSelected = () => {
    let arr = [];
    if (
      dashboardType === "truck" ||
      dashboardType === "input3" ||
      dashboardType === "input4"
    ) {
      if(average){
        arr = [...arr,'Average']
      }
      if(totalVechile){
        arr = [...arr,'Total']
      }
      if(vechilePerformance){
        arr = [...arr,'Vehicle Performance']
      }
     

      return arr;
    }
    if (dashboardType === "container") {
      if(average){
        arr = [...arr,'Average']
      }
      if(driverPerformance){
        arr = [...arr,'Driver Performance']
      }
      if(vechilePerformance){
        arr = [...arr,'Vehicle Performance']
      }
      
    
      return arr;
    }
    return arr;
  };

  const reset = () => {
    dispatch(resetFilterAndFilter());
  };


  return (
    <Box
      p={"12px"}
      display={"flex"}
      flexWrap={"wrap"}
      alignItems={"center"}
      gap={"5px"}
      style={{
        direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        textAlign:
          localStorage.getItem("language") === "he" ? "right" : "unset",
      }}
    >
      {/* Average */}
      {/* Total Vehicle */}

      <PopoverSearch
        title={translate("Vehicles")}
        selected={selectedVechile}
        subtitle={
          !!selectedVechile.length
            ? selectedVechile.length
            : dashboardType === "truck"
            ? input2Vechiles.length
            : dashboardType === "input4"
            ? input4Vechiles.length
            : dashboardType === "input3"
            ? inputVechiles.length
            : truckWeightVechiles.length
        }
        value={dashboardType === "truck"
        ? input2Vechiles
        : dashboardType === "input4"
        ? input4Vechiles
        : dashboardType === "input3"
        ? inputVechiles
        : truckWeightVechiles}
        onClick={(v) => {
          if (selectedVechile.includes(v)) {
            dispatch(
              setAllFilter({
                selectedVechile: selectedVechile.filter((a) => a !== v),
              })
            );
            dispatch(filterStart());
            return;
          }
          dispatch(
            setAllFilter({
              selectedVechile: [...selectedVechile, v],
            })
          );
          dispatch(filterStart());
        }}
      />

      {/* Vehicle Performance */}

      <PopoverSearch
        title={translate("Waste Origin")}
        subtitle={
          dashboardType === "truck"
            ? translate("Residential Containers")
            : dashboardType === "container"
            ? translate("Smart Dumpsters")
            :( dashboardType === "input3")
            ? translate("Commercial Dumpster")
            : dashboardType === "input4"
            ? translate("Weight-Monitor Trucks")
            : ""
        }
        noSearch={false}
        showSubtitle
        value={
        [
          {name:translate("Residential Containers"),value:'truck'},
          {name:translate("Smart Dumpsters"),value:'container'},
          {name:translate("Commercial Dumpster"),value:'input3'},
          {name:translate("Weight-Monitor Trucks"),value:'input4'},
      ]
        }
        onClick={(v) => {
          dispatch(
            setAllFilter({
              dashboardType: v?.value
            })
          );
          dispatch(filterStart());
        }}
        selected={
          dashboardType === "container" ? selectedContainers : selectedVechile
        }
      />

      <MultiTabPopover
        title={
          dashboardType === "truck"
            ? translate("Residential Containers")
            : dashboardType === "container"
            ? translate("Smart Dumpsters")
            : (dashboardType === "input3" )
            ? translate("Commercial Dumpster")
            : dashboardType === "input4"
            ? translate("Weight-Monitor Trucks")
            : ""
        }
        subtitle={getClassBasedOnDashboardType()
          .map((el) => el?.title)
          .join(" | ")}
        multiple
        showSubtitle
        multipleArr={getClassBasedOnDashboardType()}
        dispatch={dispatch}
        filterState={filterState}
      />

      <PopoverSearch
        title={translate(activeDataView) ?? ""}
        value={
          group_by?.name === "City"
            ? Cities.map((e) => e?.name)
            : group_by?.name === "Vehicle"
            ? vechiles
            : group_by?.name === "Zone"
            ? Zones.map((e) => e?.name)
            : group_by?.name === "Region"
            ? Region.map((e) => e?.name)
            : Sites.map((e) => e?.name)
        }
        selected={
          group_by?.name === "City"
            ? selectedCity
            : group_by?.name === "Vehicle"
            ? selectedVechile
            : group_by?.name === "Zone"
            ? Zones.map((e) => e?.name)
            : group_by?.name === "Region"
            ? selectedRegion
            : selectedSite
        }
        subtitle={group_by?.name}
        showSubtitle
        onClick={(v) => {
          let filterKey =
            group_by?.name === "City"
              ? "selectedCity"
              : group_by?.name === "Vehicle"
              ? "selectedVechile"
              : group_by?.name === "Zone"
              ? 'selectedZone'
              : group_by?.name === "Region"
              ? "selectedRegion"
              : "selectedSite";
          if (filterState[filterKey].includes(v)) {
            dispatch(
              setAllFilter({
                [filterKey]: filterState[filterKey].filter((a) => a !== v),
              })
            );
            dispatch(filterStart());

            return;
          }
          dispatch(
            setAllFilter({
              [filterKey]: [...filterState[filterKey], v],
            })
          );
          dispatch(filterStart());
        }}
      />

      
         <PopoverSearch
        title={translate("Statistics Trend")}
        subtitle={
          getPerformance().filter(d => d?.value)
          .map((el) => (el?.name))
          .join(" | ")
        }
        noSearch={false}
        showSubtitle
        value={
          getPerformance()
        }
        onClick={(v) => {
          dispatch(
            setFilterControl({
              [v.fieldName]: !v.value
            })
          );
        }}
        selected={
          getPerformanceSelected()
        }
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

export const MultiTabPopover = ({
  title,
  value,
  multiple = false,
  multipleArr,
  subtitle,
  showSubtitle = false,
  dispatch,
  filterState,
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

  const [tabvalue, setTabValue] = useState(0);

  const handleChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box
      display="flex"
      style={{
        direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        textAlign:
          localStorage.getItem("language") === "he" ? "right" : "unset",
      }}
      alignItems={"center"}
      gap={"2px"}
      flexDirection={"row"}
    >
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
        <Box
          style={{
            // direction:
            //   localStorage.getItem("language") === "he" ? "rtl" : "ltr",
            textAlign:
              localStorage.getItem("language") === "he" ? "right" : "unset",
          }}
          p={"10px"}
          maxWidth={"290px"}
          minWidth={"233px"}
        >
          {
            <>
              <Tabs
                variant="scrollable"
                customWidth={"auto"}
                value={tabvalue}
                onChange={handleChange}
              >
                {multipleArr.map((d) => (
                  <Tab label={translate(d?.title)} />
                ))}
              </Tabs>
              <PopSearch
                value={multipleArr[tabvalue]?.value}
                selected={multipleArr[tabvalue]?.selected}
                dispatch={dispatch}
                filterState={filterState}
                filterName={multipleArr[tabvalue]?.filterName}
                singleSelect={multipleArr[tabvalue]?.singleSelect}
              />
            </>
          }
        </Box>
      </Popover>
    </Box>
  );
};

export const PopSearch = ({
  value,
  selected,
  dispatch,
  filterState,
  filterName,
  singleSelect,
}) => {
  const [searchValue, setSearchValue] = useState("");
  const addValue = (v) => {
    if (!singleSelect) {
      dispatch(
        setFilter({
          name: filterName,
          value: [...filterState[filterName], v],
        })
      );
    } else {
      dispatch(
        setFilter({
          name: filterName,
          value: [v],
        })
      );
    }
    dispatch(filterStart());
  };
  const removeValue = (v) => {
    dispatch(
      setFilter({
        name: filterName,
        value: filterState[filterName].filter((el) => el !== v),
      })
    );
    dispatch(filterStart());
  };

  const isSelectedAll = selected.length === value.length;

  const handleSelectAll = () => {
    if (isSelectedAll) {
      dispatch(
        setFilter({
          name: filterName,
          value: [],
        })
      );
    } else {
      dispatch(
        setFilter({
          name: filterName,
          value: value.map((d) => d?.value ?? d?.name ?? d),
        })
      );
    }
    dispatch(filterStart());
  };
  return (
    <Box
      style={{
        direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        textAlign:
          localStorage.getItem("language") === "he" ? "right" : "unset",
      }}
      p={"10px"}
    >
      <Divider />
      <TextField
        value={searchValue}
        autoComplete="off"
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
        variant="outlined"
        placeholder={translate("Search")}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
          style: {
            height: "35px",
            borderRadius: "7px",
            marginTop: "10px",
          },
          autoComplete: "off",
        }}
        inputProps={{
          autoComplete: "off",
          id: "newText",
        }}
        fullWidth
      />
      <List
        style={{
          padding: "5px",
          maxHeight: "200px",
          overflow: "auto",
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          textAlign:
            localStorage.getItem("language") === "he" ? "right" : "unset",
        }}
      >
        {value &&
          value
            .filter((e) =>
              !!searchValue.length
                ? String(e?.name ?? e)
                    .toLowerCase()
                    .includes(searchValue.toLowerCase())
                : true
            )
            .map((d) => {
              const isSelected = selected?.includes(d?.value ?? d?.name ?? d);
              return (
                <ListItemButton
                  onClick={() => {
                    if (isSelected) {
                      removeValue(d?.value ?? d?.name ?? d);
                    } else {
                      addValue(d?.value ?? d?.name ?? d, singleSelect);
                    }
                  }}
                  style={{
                    direction:
                      localStorage.getItem("language") === "he" ? "rtl" : "ltr",
                    textAlign:
                      localStorage.getItem("language") === "he"
                        ? "right"
                        : "unset",
                  }}
                >
                  <ListItemText
                    sx={{
                      padding: "2px 0",
                      cursor: "pointer",
                      color: (theme) =>
                        isSelected
                          ? theme.palette.success.main
                          : theme.palette.text.primary,
                    }}
                  >
                    {d?.name ? translate(d?.name) : translate(d)}
                  </ListItemText>
                  {isSelected && (
                    <ListItemIcon>
                      <Check color={"success"} />
                    </ListItemIcon>
                  )}
                </ListItemButton>
              );
            })}
      </List>
      {!singleSelect && (
        <Box width={"100%"} textAlign={"right"}>
          <Button onClick={handleSelectAll}>
            <Typography textTransform={"none"} color="primary">
              {isSelectedAll
                ? translate("Deselect All")
                : translate("Select All")}
            </Typography>
          </Button>
        </Box>
      )}
    </Box>
  );
};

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
    <Box
      display="flex"
      style={{
        direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        textAlign:
          localStorage.getItem("language") === "he" ? "right" : "unset",
      }}
      alignItems={"center"}
      gap={"2px"}
      flexDirection={"row"}
    >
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
        <Box
          p={"10px"}
          style={{
            direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
            textAlign:
              localStorage.getItem("language") === "he" ? "right" : "unset",
          }}
          minWidth={"233px"}
        >
          {!multiple ? (
            <>
              <Box
                style={{
                  direction:
                    localStorage.getItem("language") === "he" ? "rtl" : "ltr",
                  textAlign:
                    localStorage.getItem("language") === "he"
                      ? "right"
                      : "unset",
                }}
                p={"5px 0"}
              >
                <Typography level="h2" fontSize="md">
                  {showSubtitle ? subtitle : title}
                </Typography>
              </Box>
              <Divider />
              <List
                style={{
                  padding: "5px",
                  maxHeight: "200px",
                  overflow: "a",
                  direction:
                    localStorage.getItem("language") === "he" ? "rtl" : "ltr",
                  textAlign:
                    localStorage.getItem("language") === "he"
                      ? "right"
                      : "unset",
                }}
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
                    {translate(data?.title)}
                  </Typography>
                </Box>
                <Divider />
                <List
                  style={{
                    padding: "8px 5px 5px 21px",
                    maxHeight: "200px",
                    overflow: "a",
                    listStyle: "disc",
                    direction:
                      localStorage.getItem("language") === "he" ? "rtl" : "ltr",
                    textAlign:
                      localStorage.getItem("language") === "he"
                        ? "right"
                        : "unset",
                  }}
                >
                  {data?.value &&
                    data?.value.map((d) => (
                      <li>
                        <ListItemText style={{ padding: "2px 0" }}>
                          {translate(d)}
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
