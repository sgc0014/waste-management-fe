import * as React from "react";
import { useTheme } from "@mui/material/styles";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { red } from "@mui/material/colors";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import Popover from "@mui/material/Popover";
import OutlinedInput from "@mui/material/OutlinedInput";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Select from "@mui/material/Select";
import CardContent from "@mui/material/CardContent";

import FusionCharts from "fusioncharts/core";
import Bar2D from "fusioncharts/viz/bar2d";
import ReactFC from "react-fusioncharts";
import FusionTheme from "fusioncharts/themes/fusioncharts.theme.fusion";
import { useDispatch, useSelector } from "react-redux";
import {
  filterStart,
  onClickChart,
  setFilter,
} from "../../../../Redux/Action/filterAction";
import FilterMenu from "./FilterMenu";
import { useTranslation } from "react-i18next";

// Resolves charts dependancy
ReactFC.fcRoot(FusionCharts, Bar2D, FusionTheme);

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 150,
    },
  },
};

function getStyles(name, personName, theme) {
  return {
    fontWeight:
      personName.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium,
    direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",

  };
}

 function CardOverview({
  title,
  total,
  filter,
  chartConfig,
  data,
  options,
  currentValue,
  setCurrentValue,
  dateFilter = false,
  filterByType = false,
  name,
  filterType = null,
}) {
  const theme = useTheme();
  const {t:translate,} = useTranslation()

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [averageOption, setAverageOption] = React.useState("Average Bin");
  const [personName, setPersonName] = React.useState([]);
  const [selectedSort, setSelectedSort] = React.useState(null);

  React.useEffect(() => {
    if (currentValue) {
      setAverageOption(currentValue);
    }
  }, [currentValue]);

  const handleAverageChange = (event) => {
    const {
      target: { value },
    } = event;

    if (setCurrentValue) {
      setCurrentValue(value);
      return;
    }
    setAverageOption(value);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const dispatch = useDispatch();

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const chartClickEvent = (eventObj, dataObj) => {
    let label = dataObj?.categoryLabel;
    dispatch(onClickChart(label, name));
  };
  const finalData =
    selectedSort && data.length
      ? data
        .map((el) => {
          return { ...el, color: "#49ccff" };
        })
        .slice(0, Number(selectedSort))
      : data.map((el) => {
        return { ...el, color: "#49ccff" };
      });
  return (
    <Card
      sx={{ position: "relative" }}
      key={data && data[0] && `${data[0].value} ${name} ${selectedSort}`}
    >
      <CardContent style={{
    direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",

      }}>
        <Box sx={{ display: "flex" }}>
          <div>
            <Typography level="h2" fontSize="md" sx={{ mt: 1, mb: 0.5 }}>
              {title}
            </Typography>
          </div>
        {!!options.length &&  <FormControl sx={{ ml: 2, width: 145 }}>
            <Select
              size="small"
              displayEmpty
              value={translate(averageOption)}
              onChange={handleAverageChange}
              inputProps={{ MenuProps: { disableScrollLock: true } }}
              input={<OutlinedInput />}
              renderValue={(selected) => {
                if (selected.length === 0) {
                  return <em>{translate("Placeholder")}</em>;
                }

                return selected;
              }}
              MenuProps={MenuProps}
            >
              <MenuItem disabled value="">
                <em>{translate("Placeholder")}</em>
              </MenuItem>
              {options.map((data) => (
                <MenuItem
                  key={data?.label}
                  value={data?.value}
                  style={getStyles(data?.label, personName, theme)}
                >
                  {data?.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>}
        </Box>

        <IconButton
          aria-label="bookmark"
          variant="plain"
          color="neutral"
          size="sm"
          sx={{
            position: "absolute", top: 16,
            right:
              localStorage.getItem('language') === 'he' ? undefined :
                8,
            left: localStorage.getItem('language') === 'he' ? 8 :
              undefined,
            visibility: (filterType === 'averageContainer' || filterType === 'driverPerformance' || filterType === 'truckPerformance') ? 'hidden' : 'visible'

          }}
          onClick={handleClick}
        >
          <FilterAltIcon />
        </IconButton>
      </CardContent>

      <ReactFC
        type="bar2d"
        width="100%"
        height="400"
        dataFormat="JSON"
        dataSource={{
          chart: chartConfig,
          data: finalData,
        }}
        fcEvent-dataplotClick={(e, d) => chartClickEvent(e, d)}
      />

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
        <FilterMenu
          dateFilter={dateFilter}
          handleClose={handleClose}
          open={open}
          filterByType={filterByType}
          selectedSort={selectedSort}
          setSelectedSort={setSelectedSort}
        />
      </Popover>
    </Card>
  );
}
export default (CardOverview)
