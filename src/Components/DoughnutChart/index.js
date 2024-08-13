import React, { useEffect } from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import { Typography as MuiTypography, Typography } from "@mui/material/";
import { red } from "@mui/material/colors";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import Popover from "@mui/material/Popover";
import Button from "@mui/material/Button";
import CardContent from "@mui/material/CardContent";
import FormLabel from "@mui/material/FormLabel";

import { useTheme } from "@mui/material/styles";
import OutlinedInput from "@mui/material/OutlinedInput";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

import FusionCharts from "fusioncharts/core";
import Doughnut2D from "fusioncharts/viz/doughnut2d";
import ReactFC from "react-fusioncharts";
import FusionTheme from "fusioncharts/themes/fusioncharts.theme.fusion";
import { useDispatch, useSelector } from "react-redux";
import {
  filterStart,
  onClickChart,
  onClickChart1,
  resetFilterAndFilter,
  setAllFilter,
} from "../../Redux/Action/filterAction";
import { HiTranslate } from "react-icons/hi";
import { isEmpty } from "lodash";
import { MenuProps } from "@/Helper";
import { useTranslation } from "react-i18next";

// Resolves charts dependancy
ReactFC.fcRoot(FusionCharts, Doughnut2D, FusionTheme);

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "average",
})(({ theme, average }) => ({
  fontSize: "13px",
  fontWeight: 700,
  color: average >= 0 ? theme.palette.success.main : theme.palette.error.main,
  margin: "10px",
}));
const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "average",
})(({ theme, average }) => ({
  fontSize: "13px",
  fontWeight: 500,
  margin: "10px",
}));
function getStyles(name, personName, theme) {
  return {
    fontWeight:
      personName.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium,
    direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
  };
}

export default function CardOverview({
  title,
  total,
  hideTotal = false,
  filter,
  data,
  options,
  handleReset,
  handleFilter,
  chartConfig,
  name,
  filterTitle,
  currentFilterStateData,
  average = null,
  current = null,
  specialDateMode = false,
  categoryMode = false,
  dataMode = false,
  containerGroupMode = false,
  handleClickCategory,
  handleDataModeClick,
  handleClickGroup,
  selectedCategory,
  selectedGroup,
  filterType = null,

}) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const {
    group_by,
    dashboardType,
    selectedCity: storeSelectedCity,
    selectedZone: storeSelectedZone,
    selectedSite: storeSelectedSite,
    selectedRegion: storeSelectedRegion,
    selectContainerTypeOptions,
    selectedVechile: storeSelectedVechile,
    selectedDriverClass,
    workplanMode,
    selectedWorkplan,
    placeCollected,
    placeNotCollected,
    workplanPlanned,
  } = useSelector((state) => state.filterReducer);
  const {t:translate} = useTranslation()

  const { allWorkplanList } = useSelector((state) => state.workplanReducer);
  const {
    destinations,
    zones,
    containerSiteOptions,
    containerTypeOptions,
    vechiles,
    driverOptions,
    containerConnectivity,
    selectedContainerConnectivity = [],
  } = useSelector((state) => state.filterReducer);

  
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { showSidebar = false } = useSelector((state) => state.uiReducer);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [personName, setPersonName] = React.useState([]);
  const [selectedCity, setSelectedCity] = React.useState([]);
  const [selectedZone, setSelectedZone] = React.useState([]);
  const [selectedVechile, setSelectedVechile] = React.useState([]);
  const [selectedDriver, setSelectedDriver] = React.useState([]);
  const [selectedSite, setSelectedSite] = React.useState([]);
  const [selectedRegion, setSelectedRegion] = React.useState([]);
  const [selectedType, setSelectedType] = React.useState([]);
  const [stateConnectivity, setStateConnectivity] = React.useState([]);
  const [stateWorkplan, setStateWorkplan] = React.useState([]);

  useEffect(() => {
    setSelectedCity(storeSelectedCity ?? []);
  }, [storeSelectedCity]);

  useEffect(() => {
    setSelectedZone(storeSelectedZone ?? []);
  }, [storeSelectedZone]);

  useEffect(() => {
    setSelectedSite(storeSelectedSite ?? []);
  }, [storeSelectedSite]);

  useEffect(() => {
    setSelectedRegion(storeSelectedRegion ?? []);
  }, [storeSelectedRegion]);

  useEffect(() => {
    setSelectedVechile(storeSelectedVechile ?? []);
  }, [storeSelectedVechile]);

  useEffect(() => {
    setSelectedType(selectContainerTypeOptions);
  }, [selectContainerTypeOptions]);

  useEffect(() => {
    setSelectedDriver(selectedDriverClass);
  }, [selectedDriverClass]);

  useEffect(() => {
    setStateConnectivity(selectedContainerConnectivity);
  }, [selectedContainerConnectivity]);

  useEffect(() => {
    setStateWorkplan(
      allWorkplanList
        .filter((d) => selectedWorkplan.includes(d?.id))
        .map((el) => el?.name)
    );
  }, [selectedWorkplan]);

  const handleChange = (event) => {
    console.log("cardEvent", event.target.name, event);
    const {
      target: { value },
    } = event;

    if (event.target.name === "selectCity") {
      setSelectedCity(typeof value === "string" ? value.split(",") : value);
    }
    if (event.target.name === "selectZone") {
      setSelectedZone(typeof value === "string" ? value.split(",") : value);
    }
    if (event.target.name === "selectSite") {
      setSelectedSite(typeof value === "string" ? value.split(",") : value);
    }
    if (event.target.name === "selectRegion") {
      setSelectedRegion(typeof value === "string" ? value.split(",") : value);
    }
    if (event.target.name === "selectType") {
      setSelectedType(typeof value === "string" ? value.split(",") : value);
    }
    if (event.target.name === "selectVechile") {
      setSelectedVechile(typeof value === "string" ? value.split(",") : value);
    }

    if (event.target.name === "selectDriver") {
      setSelectedDriver(typeof value === "string" ? value.split(",") : value);
    }
    if (event.target.name === "connectivity") {
      setStateConnectivity(
        typeof value === "string" ? value.split(",") : value
      );
    }
    if (event.target.name === "workplan") {
      setStateWorkplan(typeof value === "string" ? value.split(",") : value);
    }
    if (event.target.name === "workplan") {
      setStateWorkplan(typeof value === "string" ? value.split(",") : value);
    }

    if (filterType === null) {
      handleFilter(value, name);
      setPersonName(
        // On autofill we get a stringified value.
        typeof value === "string" ? value.split(",") : value
      );
    }
  };
  console.log(
    "cardEvent",
    selectedCity,
    selectedZone,
    selectedSite,
    selectedType,
    selectedVechile
  );
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    document.body.style.overflow = "hidden";
  };

  const handleClose = () => {
    setAnchorEl(null);
    document.body.style.overflow = "auto";
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleResetFilter = () => {
    if (filterType === "collected") {
      setSelectedCity([]);
      setSelectedZone([]);
      setSelectedVechile([]);
      setSelectedDriver([]);
      setSelectedSite([]);
      setSelectedRegion([]);
      setSelectedType([]);
      handleClose();

      dispatch(resetFilterAndFilter());
    } else if (filterType === "unplanned") {
      setSelectedCity([]);
      setSelectedZone([]);
      setSelectedVechile([]);
      setSelectedDriver([]);
      setSelectedSite([]);
      setSelectedType([]);
      handleClose();

      dispatch(resetFilterAndFilter());
    } else if (filterType === "totalContainer") {
      setStateConnectivity([]);
      setStateWorkplan([]);
      handleClose();

      dispatch(resetFilterAndFilter());
    } else {
      setPersonName([]);
      handleFilter([], name);
      dispatch(filterStart());
      handleClose();

      if (handleReset) {
        handleReset();
      }
    }
  };
  const handleSave = () => {
    handleClose();
    dispatch(
      setAllFilter({
        selectedCity,
        selectedZone,
        selectedSite,
        selectContainerTypeOptions: selectedType,
        selectedVechile,
        selectedRegion,
        selectedDriverClass: selectedDriver,
        selectedContainerConnectivity: stateConnectivity,
        selectedWorkplan: allWorkplanList
          .filter((d) => stateWorkplan.includes(d?.name))
          .map((el) => el?.id),
      })
    );

    dispatch(filterStart());
  };
  const chartClickEvent = (eventObj, dataObj) => {
    console.log("click detected", eventObj, dataObj,specialDateMode,containerGroupMode,categoryMode,dataMode);

    if (dataObj && dataObj?.categoryLabel) {
      let label = dataObj?.categoryLabel;
      if (specialDateMode) {
        dispatch(
          setAllFilter({
            selectedDate: {
              name: "Exact Dates",
              dateFrom: label,
              dateTo: label,
            },
            dateMode: false,
          })
        );
        dispatch(filterStart());
      } else if (containerGroupMode) {
        handleClickGroup(label);
        dispatch(
          setAllFilter({
            selectedContainerGroup: [label],
          })
        );
        dispatch(filterStart());
      } else if (categoryMode) {
        handleClickCategory(label);
        dispatch(
          setAllFilter({
            dateMode: false,
          })
        );
      } else if (dataMode) {
        handleDataModeClick();
      } else {
        if (workplanMode) {
          if (title.includes("Linked")) {
            const singlePlace = [...placeCollected, ...placeNotCollected].find(
              (el) => el?.LABEL === label
            );
            const placeName = singlePlace?.LABEL_TYPE.includes("REGION")
              ? "selectedRegion"
              : singlePlace?.LABEL_TYPE.includes("SITE")
              ? "selectedSite"
              : singlePlace?.LABEL_TYPE.includes("ZONE")
              ? "selectedZone"
              : "selectedCity";
            dispatch(
              onClickChart(label, placeName, false, true, true)
            );
          }
        }
        console.log("click detected after 123", label, name);

        dispatch(onClickChart(label, name, false, true));
      }
    }
  };

  return (
    <Card
      sx={{ maxWidth: 345, position: "relative", minHeight: "413px" }}
      key={`${total} ${showSidebar} ${
        group_by?.name
      } ${specialDateMode} ${categoryMode} ${dataMode} ${containerGroupMode}   ${dashboardType} ${
        !!data.length ? data[0]?.label : "null"
      }`}
    >
      <CardContent
        style={{
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
        }}
      >
        <MuiTypography level="h2" fontSize="md" sx={{ mb: 0.5,height:'60px' }}>
          {translate(title)}
        </MuiTypography>
        <MuiTypography sx={{ height: "33px" }} variant="h5">
          {!hideTotal ? total : ""}
        </MuiTypography>
        
        {average !== null && (
          <Typography1 average={average} variant="h5">
            {"("}
            {average}
            {"%)"}
          </Typography1>
        )}
        {average !== null && current !== null && (
          <Typography2>
            {translate(`Average per day`)}
            {" : "}
            <span style={{ fontWeight: 500 }}>{current}</span>
          </Typography2>
        )}
        <MuiTypography variant="body2" color="text.secondary">
          {filter && !!filter.length ? `${translate(`From ${filter}`)}` : ""}
        </MuiTypography>

        <IconButton
          aria-label="bookmark"
          variant="plain"
          color="neutral"
          size="sm"
          sx={{
            position: "absolute",
            top: "5px",
            right: "5px",
            visibility:
              filterType === "planned" || filterType === "notCollected"
                ? "hidden"
                : "visible",
          }}
          onClick={handleClick}
        >
          <FilterAltIcon />
        </IconButton>
      </CardContent>

      {!isEmpty(data) && (
        <ReactFC
          type="doughnut2d"
          width="100%"
          height={title === 'Collection Distribution by Reason' ? "268" : "270"}
          dataFormat="JSON"
          dataSource={{
            chart: {
              ...chartConfig,
              showPlotBorder: "1",
              plotBorderThickness: "2",
              plotBorderColor: "#fff",
              showLabels: "0",
              showValues: "0",
              plotToolText: specialDateMode
                ? "$label"
                : "$label, $dataValue <br> $percentValue of total",
            },
            data: data,
          }}
          fcEvent-dataplotClick={chartClickEvent}
        />
      )}
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        disableScrollLock={true}
      >
        <Box
          sx={{
            p: 1,
            direction:
              localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          }}
        >
          <MuiTypography sx={{ p: 2 }}>
            {translate("Filter Option")}
          </MuiTypography>
          {filterType === "weight" ? (
            <Box
              display="flex"
              sx={{ p: 1, maxHeight: "340px", overflow: "auto" }}
              flexDirection={"column"}
            >
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select City")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectCity"
                  value={selectedCity}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {destinations &&
                    destinations?.map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {translate(item)}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select Zone")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectZone"
                  value={selectedZone}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {zones &&
                    zones?.map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {translate(item)}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select Region")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectRegion"
                  value={selectedRegion}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {Region &&
                    Region?.map((el) => el?.name).map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {item}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select Site")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectSite"
                  value={selectedSite}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {Sites &&
                    Sites?.map((el) => el?.name).map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {item}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>

              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Vehicle Filter")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectVechile"
                  value={selectedVechile}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {vechiles &&
                    vechiles?.map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {item}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Box>
          ) : filterType === "collected" ? (
            <Box
              display="flex"
              sx={{ p: 1, maxHeight: "340px", overflow: "auto" }}
              flexDirection={"column"}
            >
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select City")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectCity"
                  value={selectedCity}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {destinations &&
                    destinations?.map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {translate(item)}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select Zone")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectZone"
                  value={selectedZone}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {zones &&
                    zones?.map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {translate(item)}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select Region")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectRegion"
                  value={selectedRegion}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {Region &&
                    Region?.map((el) => el?.name).map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {item}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select Site")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectSite"
                  value={selectedSite}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {Sites &&
                    Sites?.map((el) => el?.name).map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {item}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Driver Filter")}</FormLabel>

                <Select
                  multiple
                  displayEmpty
                  name="selectDriver"
                  value={
                    selectedDriver
                      ? driverOptions.filter((el) =>
                          selectedDriver?.includes(el?.id)
                        )
                      : []
                  }
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.map((el) => el?.name).join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {driverOptions &&
                    !!driverOptions.length &&
                    driverOptions.map((item) => (
                      <MenuItem
                        key={item?.name}
                        value={item?.id}
                        style={getStyles(item?.name, personName, theme)}
                      >
                        {translate(item?.name)}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Vehicle Filter")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectVechile"
                  value={selectedVechile}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {vechiles &&
                    vechiles?.map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {item}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select Type")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectType"
                  value={selectedType}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {containerTypeOptions &&
                    containerTypeOptions?.map((item) => (
                      <MenuItem
                        key={item.name}
                        value={item.name}
                        style={getStyles(item.name, personName, theme)}
                      >
                        {item.name}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Box>
          ) : filterType === "unplanned" ? (
            <Box
              display="flex"
              sx={{ p: 1, maxHeight: "340px", overflow: "auto" }}
              flexDirection={"column"}
            >
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Driver Filter")}</FormLabel>

                <Select
                  multiple
                  displayEmpty
                  name="selectDriver"
                  value={
                    selectedDriver
                      ? driverOptions.filter((el) =>
                          selectedDriver?.includes(el?.id)
                        )
                      : []
                  }
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.map((el) => el?.name).join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {driverOptions &&
                    !!driverOptions.length &&
                    driverOptions.map((item) => (
                      <MenuItem
                        key={item?.name}
                        value={item?.id}
                        style={getStyles(item?.name, personName, theme)}
                      >
                        {translate(item?.name)}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Vehicle Filter")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectVechile"
                  value={selectedVechile}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {vechiles &&
                    vechiles?.map((item) => (
                      <MenuItem
                        key={item}
                        value={item}
                        style={getStyles(item, personName, theme)}
                      >
                        {item}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>{translate("Select Type")}</FormLabel>
                <Select
                  multiple
                  displayEmpty
                  name="selectType"
                  value={selectedType}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {containerTypeOptions &&
                    containerTypeOptions?.map((item) => (
                      <MenuItem
                        key={item.name}
                        value={item.name}
                        style={getStyles(item.name, personName, theme)}
                      >
                        {item.name}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Box>
          ) : filterType === "totalContainer" ? (
            workplanMode ? (
              <Box
                display="flex"
                sx={{ p: 1, maxHeight: "340px", overflow: "auto" }}
                flexDirection={"column"}
              >
                   <Box color="black" display={'flex'} gap={'7px'} alignItems={'center'}>
                <Button onClick={()=>{
                  dispatch(setAllFilter({workplanPlanned:['planned']}))
                }} color={workplanPlanned.includes("planned") ?'primary':'inherit'} variant="outlined"><Typography textTransform={'capitalize'}> Planned</Typography></Button>
                <Button onClick={()=>{
                  dispatch(setAllFilter({workplanPlanned:['unplanned']}))
                }} color={workplanPlanned.includes("unplanned") ?'primary':'inherit'}  variant="outlined"><Typography textTransform={'capitalize'}> UnPlanned</Typography></Button>
                <Button onClick={()=>{
                  dispatch(setAllFilter({workplanPlanned:['all']}))
                }} color={workplanPlanned.includes("all") ?'primary':'inherit'}  variant="outlined"><Typography textTransform={'capitalize'}> All</Typography></Button>
                </Box>
                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                  <FormLabel>{translate("Workplan")}</FormLabel>
                  <Select
                    name="workplan"
                    multiple
                    displayEmpty
                    value={stateWorkplan}
                    onChange={handleChange}
                    input={<OutlinedInput />}
                    renderValue={(selected) => {
                      if (selected.length === 0) {
                        return <em>{translate("Placeholder")}</em>;
                      }

                      return selected.join(", ");
                    }}
                    MenuProps={MenuProps}
                    inputProps={{ "aria-label": "Without label" }}
                  >
                    <MenuItem
                      disabled
                      style={getStyles(null, personName, theme)}
                      value=""
                    >
                      <em>{translate("Placeholder")}</em>
                    </MenuItem>
                    {allWorkplanList &&
                      allWorkplanList.map((item) => (
                        <MenuItem
                          key={item?.name}
                          value={item?.name}
                          style={getStyles(item?.name, personName, theme)}
                        >
                          {translate(item?.name)}
                        </MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </Box>
            ) : (
              <Box
                display="flex"
                sx={{ p: 1, maxHeight: "340px", overflow: "auto" }}
                flexDirection={"column"}
              >
                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                  <FormLabel>{translate("Connectivity")}</FormLabel>
                  <Select
                    name="connectivity"
                    multiple
                    displayEmpty
                    value={stateConnectivity}
                    onChange={handleChange}
                    input={<OutlinedInput />}
                    renderValue={(selected) => {
                      if (selected.length === 0) {
                        return <em>{translate("Placeholder")}</em>;
                      }

                      return selected.join(", ");
                    }}
                    MenuProps={MenuProps}
                    inputProps={{ "aria-label": "Without label" }}
                  >
                    <MenuItem
                      disabled
                      style={getStyles(null, personName, theme)}
                      value=""
                    >
                      <em>{translate("Placeholder")}</em>
                    </MenuItem>
                    {containerConnectivity &&
                      containerConnectivity.map((item) => (
                        <MenuItem
                          key={item?.name}
                          value={item?.value}
                          style={getStyles(item?.name, personName, theme)}
                        >
                          {translate(item?.name)}
                        </MenuItem>
                      ))}
                  </Select>
                </FormControl>
              </Box>
            )
          ) : (
            <Box
              display="flex"
              sx={{ p: 1, maxHeight: "340px", overflow: "auto" }}
              flexDirection={"column"}
            >
              <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>
                  {translate(filterTitle) ?? translate("Select Graph")}
                </FormLabel>
                <Select
                  multiple
                  displayEmpty
                  value={personName}
                  onChange={handleChange}
                  input={<OutlinedInput />}
                  renderValue={(selected) => {
                    if (selected.length === 0) {
                      return <em>{translate("Placeholder")}</em>;
                    }

                    return selected.join(", ");
                  }}
                  MenuProps={MenuProps}
                  inputProps={{ "aria-label": "Without label" }}
                >
                  <MenuItem
                    disabled
                    style={getStyles(null, personName, theme)}
                    value=""
                  >
                    <em>{translate("Placeholder")}</em>
                  </MenuItem>
                  {options &&
                    options.map((item) => (
                      <MenuItem
                        key={item?.name}
                        value={item?.name}
                        style={getStyles(item?.name, personName, theme)}
                      >
                        {translate(item?.name ?? item)}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            </Box>
          )}

          <Box sx={{ display: "flex", alignItems: "flex-end" }}>
            <Box sx={{ flexGrow: 1 }} />
            <Button
              variant="text"
              size="sm"
              color="primary"
              aria-label="Explore Bahamas Islands"
              sx={{ ml: "auto" }}
              onClick={handleResetFilter}
            >
              {translate("Reset")}
            </Button>
            <Button
              variant="contained"
              size="sm"
              color="primary"
              aria-label="Explore Bahamas Islands"
              sx={{ ml: "auto", fontWeight: 600 }}
              onClick={handleSave}
            >
              {translate("Apply")}
            </Button>
          </Box>
        </Box>
      </Popover>
    </Card>
  );
}
