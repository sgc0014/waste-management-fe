import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import { Typography as MuiTypography } from "@mui/material/";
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
  setAllFilter,
} from "../../Redux/Action/filterAction";
import { translate } from "../../helpers/common";
import { HiTranslate } from "react-icons/hi";
import { isEmpty } from "lodash";

// Resolves charts dependancy
ReactFC.fcRoot(FusionCharts, Doughnut2D, FusionTheme);

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};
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
  };
}

export default function CardOverview({
  title,
  total,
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
  type = null
}) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { group_by, dashboardType } = useSelector(
    (state) => state.filterReducer
  );

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [personName, setPersonName] = React.useState([]);

  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    handleFilter(value, name);
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === "string" ? value.split(",") : value
    );
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleResetFilter = () => {
    setPersonName([]);
    handleFilter([], name);
    dispatch(filterStart());
    handleClose();

    if (handleReset) {
      handleReset();
    }
  };
  const handleSave = () => {
    handleClose();
    dispatch(filterStart());
  };
  const chartClickEvent = (eventObj, dataObj) => {
    console.log(eventObj, dataObj);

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
        dispatch(onClickChart(label, name, false, true));
      }
    }
  };
  console.log("chartClickEvent", name, data);
  return (
    <Card
      sx={{ maxWidth: 345, position: "relative", minHeight: "413px" }}
      key={`${total} ${group_by?.name
        } ${specialDateMode} ${categoryMode} ${dataMode} ${containerGroupMode} ${selectedCategory} ${selectedGroup} ${dashboardType} ${!!data.length ? data[0]?.label : "null"
        }`}
    >
      <CardContent>
        <MuiTypography level="h2" fontSize="md" sx={{ mb: 0.5 }}>
          {translate(title)}
        </MuiTypography>
        <MuiTypography sx={{ height: "33px" }} variant="h5">
          {total}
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
          sx={{ position: "absolute", top: "5px", right: "5px" }}
          onClick={handleClick}
        >
          <FilterAltIcon />
        </IconButton>
      </CardContent>

      {!isEmpty(data) && (
        <ReactFC
          type="doughnut2d"
          width="100%"
          height="300"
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
        <Box sx={{ p: 1, }}>
          <MuiTypography sx={{ p: 2, }}>
            {translate("Filter Option")}
          </MuiTypography>
          {
            type === 'collected' ?
              <Box display="flex" sx={{ p: 1, maxHeight: '340px', overflow: 'auto' }} flexDirection={'column'}>
                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                  <FormLabel>
                    {translate("Select City")}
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
                    <MenuItem disabled value="">
                      <em>{translate("Placeholder")}</em>
                    </MenuItem>
                    {options &&
                      options.map((item) => (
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
                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                  <FormLabel>
                    {translate("Select Zone")}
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
                    <MenuItem disabled value="">
                      <em>{translate("Placeholder")}</em>
                    </MenuItem>
                    {options &&
                      options.map((item) => (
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
                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                  <FormLabel>
                    {translate("Select Site")}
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
                    <MenuItem disabled value="">
                      <em>{translate("Placeholder")}</em>
                    </MenuItem>
                    {options &&
                      options.map((item) => (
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
                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                  <FormLabel>
                    {translate(filterTitle) ?? translate("Driver Filter")}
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
                    <MenuItem disabled value="">
                      <em>{translate("Placeholder")}</em>
                    </MenuItem>
                    {options &&
                      options.map((item) => (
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
                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                  <FormLabel>
                    {translate("Vehicle Filter")}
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
                    <MenuItem disabled value="">
                      <em>{translate("Placeholder")}</em>
                    </MenuItem>
                    {options &&
                      options.map((item) => (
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
                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                  <FormLabel>
                    {translate("Type Filter")}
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
                    <MenuItem disabled value="">
                      <em>{translate("Placeholder")}</em>
                    </MenuItem>
                    {options &&
                      options.map((item) => (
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
              :
              type === 'unplanned' ?
                <Box display="flex" sx={{ p: 1, maxHeight: '340px', overflow: 'auto' }} flexDirection={'column'}>

                  <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                    <FormLabel>
                      {translate("Driver Filter")}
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
                      <MenuItem disabled value="">
                        <em>{translate("Placeholder")}</em>
                      </MenuItem>
                      {options &&
                        options.map((item) => (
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
                  <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                    <FormLabel>
                      {translate("Vehicle Filter")}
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
                      <MenuItem disabled value="">
                        <em>{translate("Placeholder")}</em>
                      </MenuItem>
                      {options &&
                        options.map((item) => (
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
                  <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                    <FormLabel>
                      {translate("Type Filter")}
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
                      <MenuItem disabled value="">
                        <em>{translate("Placeholder")}</em>
                      </MenuItem>
                      {options &&
                        options.map((item) => (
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
                :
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
                    <MenuItem disabled value="">
                      <em>{translate("Placeholder")}</em>
                    </MenuItem>
                    {options &&
                      options.map((item) => (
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

          }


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
