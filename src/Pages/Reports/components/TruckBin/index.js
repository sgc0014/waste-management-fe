import { alpha, styled } from "@mui/material/styles";
import { visuallyHidden } from "@mui/utils";
import PropTypes from "prop-types";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
// import Container from '@mui/material/Container';
import ArchiveIcon from "@mui/icons-material/Archive";
import EditIcon from "@mui/icons-material/Edit";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import FilterListIcon from "@mui/icons-material/FilterList";
import ImageIcon from "@mui/icons-material/Image";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Divider from "@mui/material/Divider";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Toolbar from "@mui/material/Toolbar";
import { LazyLoadImage } from "react-lazy-load-image-component";
import showingIcon from "@/assets/images/showing.svg";

import {
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  IconButton,
  OutlinedInput,
  Popover,
  Select,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { Stack } from "@mui/system";
import _, { orderBy, uniq } from "lodash";
import LayoutContainer from "@/Containers/DashboardLayout";

import axios1, { API } from "@/axiosConfig1";
import CustomSwitch from "../CustomSwitch";
import Share from "../Share";
import { CheckBox, ContentCopy, FilterAlt } from "@mui/icons-material";
import { ToastContainer, toast } from "react-toastify";

import { CopyToClipboard } from "react-copy-to-clipboard";
import moment from "moment";
import DetailedReport from "./DetailedReport";
import SummaryReport from "./SummaryReport";
import MainReport from "./MainReport";
import { setAllFilter } from "@/Redux/Action/filterAction";
import { translate } from "@/helpers/common";
import JsFileDownloader from "js-file-downloader";
import { MenuProps } from "@/Helper";
import ReportFilter from "./ReportFilter";

const StyledCheckbox = styled((props) => {
  const { isActive, ...other } = props;
  return <Checkbox {...other} />;
})(({ theme, isActive }) => ({
  borderRadius: "4px",
  "&>svg": {
    color: isActive ? theme.palette.purple : theme.palette.grey.main,
  },
}));
const Typography5 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: "#B5B5C3",
}));
const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box maxWidth={"86vw"} sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}
export default function TruckReport() {
  const [tabValue, setTabValue] = React.useState(0);

  const {
    zones,
    destinations,
    vechiles,
    selectedDate,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectBinPosition,
    selectBinColorOptions,
    selectBinSizeOptions,
    selectedCapacityOptions,
    selectedMeasures,
    selectBinPositionOptions,
    group_by,
    selectLiftTypeOptions,
    selectLiftStatusOptions,
    selectedSite,
    selectedRegion,
  } = useSelector((state) => state.filterReducer);

  const authState = useSelector((state) => state.authReducer);

  const dispatch = useDispatch();
  const userCountry = authState?.AuthData?.country;

  const { Cities } = useSelector((state) => state.cityReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);

  const filterParamsData = () => {
    const finalZone = !!selectedZone.length
      ? selectedZone.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalZoneId =
      !!selectedZone.length && !!Zones.length
        ? !!Zones.filter((d) => selectedZone?.includes(d?.name)).length &&
          Zones.filter((d) => selectedZone?.includes(d?.name))
            .map((el) => el?.id)
            .reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalCity = !!selectedCity.length
      ? selectedCity.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalCityId =
      !!selectedCity.length && !!Cities.length
        ? !!Cities.filter((d) => selectedCity?.includes(d?.name)).length &&
          Cities.filter((d) => selectedCity?.includes(d?.name))
            .map((el) => el?.id)
            .reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalSite = !!selectedSite.length
      ? selectedSite.reduce((f, s) => `${f}','${s}`)
      : undefined;

    const finalRegionId =
      !!selectedRegion.length && !!Region.length
        ? !!Region.filter((d) => selectedRegion?.includes(d?.name)).length &&
          Region.filter((d) => selectedRegion?.includes(d?.name))
            .map((el) => el?.id)
            .reduce((f, s) => `${f}','${s}`)
        : undefined;

    const finalSiteId =
      !!selectedSite.length && !!Sites.length
        ? !!Sites.filter((d) => selectedSite?.includes(d?.name)).length &&
          Sites.filter((d) => selectedSite?.includes(d?.name))
            .map((el) => el?.id)
            .reduce((f, s) => `${f}','${s}`)
        : undefined;

    const finalRegion = !!selectedRegion.length
      ? selectedRegion.reduce((f, s) => `${f}','${s}`)
      : undefined;

    const finalVechile = !!selectedVechile.length
      ? selectedVechile.reduce((f, s) => `${f}','${s}`)
      : undefined;

    const finalVehicleId =
      !!selectedVechile.length && !!Vehicles.length
        ? !!Vehicles.filter((d) => selectedVechile?.includes(d?.vehicle_name))
            .length &&
          Vehicles.filter((d) => selectedVechile?.includes(d?.vehicle_name))
            .map((el) => el?.id)
            .reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalMeasure = !!selectedMeasures.length
      ? selectedMeasures.reduce((f, s) => `${f}','${s}`)
      : undefined;

    const finalShowColor = !!selectBinColorOptions.length
      ? selectBinColorOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalShowSize = !!selectBinSizeOptions.length
      ? selectBinSizeOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalShowCapacity = !!selectedCapacityOptions.length
      ? selectedCapacityOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalShowPosition = !!selectBinPositionOptions.length
      ? selectBinPositionOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalLiftStatus = !!selectLiftStatusOptions.length
      ? selectLiftStatusOptions.reduce(
          (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
        )
      : undefined;
    const finalLiftType = !!selectLiftTypeOptions.length
      ? selectLiftTypeOptions.reduce(
          (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
        )
      : undefined;
    const params = {
      bin_type: "Waste_Bin_Lift",
      zone_list: finalZone ? "'" + finalZone + "'" : undefined,
      zone_id_list: finalZoneId ? "'" + finalZoneId + "'" : undefined,
      city_list: finalCity ? "'" + finalCity + "'" : undefined,
      city_id_list: finalCityId ? "'" + finalCityId + "'" : undefined,
      site: finalSite ? "'" + finalSite + "'" : undefined,
      site_id: finalSiteId ? "'" + finalSiteId + "'" : undefined,
      region: finalRegion ? "'" + finalRegion + "'" : undefined,
      region_id: finalRegionId ? "'" + finalRegionId + "'" : undefined,
      plate_id_list: finalVechile ? "'" + finalVechile + "'" : undefined,
      vehicle_ids: finalVehicleId ? "'" + finalVehicleId + "'" : undefined,

      occurence_from: selectedDate?.dateFrom ?? "2022-01-01",
      occurence_to: selectedDate?.dateTo ?? "2022-01-01",
      blue_count: selectBinColorOptions?.includes("color_blue") ? 1 : undefined,
      green_count: selectBinColorOptions?.includes("color_green")
        ? 1
        : undefined,
      orange_count: selectBinColorOptions?.includes("color_orange")
        ? 1
        : undefined,
      unknown_count: selectBinColorOptions?.includes("color_unknown")
        ? 1
        : undefined,
      position_open: selectBinPositionOptions?.includes("position_open")
        ? 1
        : undefined,
      position_close: selectBinPositionOptions?.includes("position_close")
        ? 1
        : undefined,
      size_240_360: selectBinSizeOptions?.includes("size_240_360")
        ? 1
        : undefined,
      size_770_1100: selectBinSizeOptions?.includes("size_770_1100")
        ? 1
        : undefined,
      capacity_0: selectedCapacityOptions?.includes("capacity_0")
        ? 1
        : undefined,
      capacity_50: selectedCapacityOptions?.includes("capacity_50")
        ? 1
        : undefined,
      capacity_100: selectedCapacityOptions?.includes("capacity_100")
        ? 1
        : undefined,
      measures: finalMeasure ? "'" + finalMeasure + "'" : undefined,
      show_only_color: finalShowColor ? "'" + finalShowColor + "'" : undefined,
      show_only_position: finalShowPosition
        ? "'" + finalShowPosition + "'"
        : undefined,

      show_only_capacity: finalShowCapacity
        ? "'" + finalShowCapacity + "'"
        : undefined,

      show_only_size: finalShowSize ? "'" + finalShowSize + "'" : undefined,

      group_by: group_by ? group_by?.value : undefined,
      selectLiftStatusOptions: !!selectLiftStatusOptions.length
        ? selectLiftStatusOptions.join(":")
        : undefined,
      selectLiftTypeOptions: !!selectLiftTypeOptions.length
        ? selectLiftTypeOptions.join(":")
        : undefined,
      lift_status: finalLiftStatus ? "'" + finalLiftStatus + "'" : undefined,
      lift_type: finalLiftType ? "'" + finalLiftType + "'" : undefined,
      position: selectBinPositionOptions.map((el) => el?.toUpperCase()),
      color: selectBinColorOptions.map((el) => el?.toUpperCase()),
      size: selectBinSizeOptions.map((el) => el?.toUpperCase()),
      capacity: selectedCapacityOptions.map((el) => el?.toUpperCase()),
      country: userCountry ?? "Israel",
    };

    return params;
  };

  // Avoid a layout jump when reaching the last page with empty rows.
  // const emptyRows = page > 1 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;
  return (
    <LayoutContainer>
      <Box sx={{ width: "100%" }}>
        <Paper sx={{ width: "100%", mb: 2 }}>
          <TabPanel value={tabValue} index={0}>
            <SummaryReport
              tabValue={tabValue}
              setTabValue={setTabValue}
              filterParamsData={filterParamsData}
            />
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            <DetailedReport
              tabValue={tabValue}
              setTabValue={setTabValue}
              filterParamsData={filterParamsData}
            />
          </TabPanel>
          <TabPanel value={tabValue} index={2}>
            <MainReport
              tabValue={tabValue}
              setTabValue={setTabValue}
              filterParamsData={filterParamsData}
            />
          </TabPanel>
        </Paper>
      </Box>
    </LayoutContainer>
  );
}

export function EnhancedTableHead(props) {
  const {
    onSelectAllClick,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort,
    headCells,
    setHeadCells,
    page,
    reportsData,
    selected,
    noCheckbox,
    nestedFlow = false,
  } = props;

  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        {!noCheckbox && (
          <TableCell padding="checkbox">
            <Checkbox
              color="primary"
              indeterminate={numSelected > 0 && numSelected < rowCount}
              checked={_.difference(reportsData, selected).length === 0}
              onChange={onSelectAllClick}
              inputProps={{
                "aria-label": "select all desserts",
              }}
            />
          </TableCell>
        )}
        {headCells
          .filter((elem) => elem?.visible)
          .map((headCell) => (
            <TableCell
              key={headCell.id}
              align={
                headCell.nestedLayout && !!headCell.nestedLayout.length
                  ? "center"
                  : headCell.numeric
                  ? "right"
                  : "left"
              }
              padding={headCell.disablePadding ? "none" : "normal"}
              sortDirection={orderBy === headCell.id ? order : false}
              colSpan={
                headCell.nestedLayout && !!headCell.nestedLayout.length
                  ? headCell.nestedLayout.length
                  : 1
              }
              sx={{
                borderLeft:
                  headCell.nestedLayout && !!headCell.nestedLayout.length
                    ? "1px solid rgba(224, 224, 224, 1)"
                    : "none",
              }}
            >
              {headCell.sortable ? (
                <TableSortLabel
                  active={orderBy === headCell.id}
                  direction={orderBy === headCell.id ? order : "asc"}
                  onClick={createSortHandler(
                    headCell?.nestedLayout && !!headCell?.nestedLayout.length
                      ? headCell?.nestedLayout
                          .map((el) => el?.sortKey)
                          .join(",")
                      : headCell.sortKey
                  )}
                >
                  {headCell.label}
                  {orderBy === headCell.id ? (
                    <Box component="span" sx={visuallyHidden}>
                      {order === "desc"
                        ? "sorted descending"
                        : "sorted ascending"}
                    </Box>
                  ) : null}
                </TableSortLabel>
              ) : (
                headCell.label
              )}
            </TableCell>
          ))}
      </TableRow>

      {nestedFlow && (
        <TableRow>
          {!noCheckbox && <TableCell padding="checkbox"></TableCell>}
          {headCells
            .filter((elem) => elem?.visible)
            .map((headCell) =>
              headCell.nestedLayout && !!headCell.nestedLayout.length ? (
                headCell.nestedLayout
                  .filter((elem) => elem.visible)
                  .map((data, i) => (
                    <TableCell
                      key={data.id}
                      align="center"
                      padding={headCell.disablePadding ? "none" : "normal"}
                      sortDirection={orderBy === headCell.id ? order : false}
                      sx={{
                        borderLeft:
                          i === 0 ? "1px solid rgba(224, 224, 224, 1)" : "none",
                        borderRight:
                          i === 0 ? "1px solid rgba(224, 224, 224, 1)" : "none",
                      }}
                    >
                      {data.sortable ? (
                        <TableSortLabel
                          active={orderBy === data.id}
                          direction={orderBy === data.id ? order : "asc"}
                          onClick={createSortHandler(data.sortKey)}
                        >
                          {data.label}
                          {orderBy === data.id ? (
                            <Box component="span" sx={visuallyHidden}>
                              {order === "desc"
                                ? "sorted descending"
                                : "sorted ascending"}
                            </Box>
                          ) : null}
                        </TableSortLabel>
                      ) : (
                        data.label
                      )}
                    </TableCell>
                  ))
              ) : (
                <TableCell></TableCell>
              )
            )}
        </TableRow>
      )}
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.oneOf(["asc", "desc"]).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
};

export function EnhancedTableToolbar(props) {
  const {
    numSelected,
    headCells,
    setHeadCells,
    selected,
    rows,
    page,
    order,
    orderBy,
    rowsPerPage,
    tabValue,
    setTabValue,
    altEvent,
    headers = [],
    hidePageEvents = false,
    allowAll = false,
  } = props;
  const [allEvents1, setAllEvents1] = React.useState(true);
  const [allEvents2, setAllEvents2] = React.useState(true);
  const [allEvents3, setAllEvents3] = React.useState(true);
  const [detailedReports, setDetailedReports] = React.useState(true);
  const [pendingTask, setPendingTask] = React.useState(null);
  const dispatch = useDispatch();

  const { group_by, dashboardType, pendingProcess, inputPendingProcess } =
    useSelector((state) => state.filterReducer);

  let allEvents =
    tabValue === 0 ? allEvents1 : tabValue === 1 ? allEvents2 : allEvents3;

  const generateDoc = async (type) => {
    console.log("test", selected, dashboardType);

    setLoading(true);
    const filterQueryParams = props.filterParamsData();

    const link = document.createElement("a");
    link.target = "_blank";
    link.download = "report_" + new Date().getTime();
    const rowsId =
      !selected.length &&
      !!rows.length &&
      rows.map((el) => (altEvent ? el?.LIFT_ID : el?.EVENT_ID));

    const finalEventId = !!selected.length
      ? selected.reduce((f, s) => `${f?.toLowerCase()}','${s?.toLowerCase()}`)
      : rowsId && !!rowsId.length
      ? rowsId.reduce((f, s) => `${f?.toLowerCase()}','${s?.toLowerCase()}`)
      : undefined;

    let finalHeaders = [];
    if (group_by?.name?.toLowerCase()?.includes("vehicle")) {
      finalHeaders = ["PLATE_ID", "CITY", ...headers];
    } else {
      finalHeaders = ["CITY", "PLATE_ID", ...headers];
    }

    await axios1
      .post(
        dashboardType === "input3"
          ? allEvents
            ? "/api/input3/summary_report/mass"
            : "/api/input3/summary_report/download"
          : allEvents
          ? "/api/summary_report_v2/download"
          : "/api/summary_report_v2/page/download",

        {
          ...filterQueryParams,

          offset: allEvents ? 6000 : rowsPerPage,
          occurence_from: filterQueryParams?.occurence_from,
          occurence_to: filterQueryParams?.occurence_to,
          file_format: "xls",
          page: allEvents ? 1 : page,
          all_event: allEvents ? true : false,
          order: order,
          sort: orderBy,
          columns_headers: uniq(finalHeaders),
          isHebrew: localStorage.getItem("language")
            ? localStorage.getItem("language") === "he"
              ? true
              : false
            : false,
          zones: filterQueryParams?.zone_list,
          regions: filterQueryParams?.region,
          sites: filterQueryParams?.site,
          plate_ids: filterQueryParams?.plate_id_list,
        },
        { responseType: "json" }
      )
      .then((res) => {
        setPendingTask(res.data);
        setPendingProcess(false);

        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (pendingTask) {
      toast.info("Please wait preparing your file.");

      setTimeout(() => {
        setPendingProcess(dashboardType);

        getLinkForPending();
      }, 2000);
    }
  }, [pendingTask]);
  console.log("oending", pendingTask, pendingProcess);

  const setPendingProcess = (type) => {
    if (dashboardType === "input3") {
      dispatch(
        setAllFilter({
          inputPendingProcess: type,
        })
      );
    } else {
      dispatch(
        setAllFilter({
          pendingProcess: type,
        })
      );
    }
  };
  const getLinkForPending = async () => {
    try {
      setPendingProcess(dashboardType);
      console.log(" oending running");
      if (allEvents) {
        const status = await axios1.get(
          allEvents
            ? `/api/oci/${pendingTask?.task_id}/status`
            : `/api/${pendingTask?.task_id}/status`
        );
        if (status?.data?.state === "SUCCESS") {
          setPendingTask(null);
          setPendingProcess(false);

          if (allEvents) {
            new JsFileDownloader({
              url:
                API.slice(0, -1) +
                `/api/download?file_name=${
                  status?.data?.path.split("/static/")[1]
                }&file_path=${status?.data?.path.slice(1)}`,
            });
          } else {
            new JsFileDownloader({
              url: API.slice(0, -1) + pendingTask?.path,
            });
          }
        } else if (
          status?.data?.state === "FAILURE" ||
          status?.data?.state === "ERROR"
        ) {
          setPendingTask(null);
          setPendingProcess(false);

          toast.error("Something went wrong.");
        } else {
          setTimeout(() => {
            getLinkForPending();
          }, 5000);
        }
      } else {
        window.open(API.slice(0, -1) + pendingTask?.path, "_blank");
        setPendingTask(null);
        setPendingProcess(false);
      }
    } catch (error) {
      setPendingTask(null);
      setPendingProcess(false);

      toast.error("Something went wrong.");
    }
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const hideHeader = (selected) => {
    if (tabValue === 1) {
      //for detailed report in bin if bin_color_0 is hidden or shown ==> bin_capacity_0, bin_position_0 also changed
      if (
        selected?.id?.split("_") &&
        selected?.id?.split("_")[2] &&
        (selected?.id?.split("_")[2] === "0" ||
          selected?.id?.split("_")[2] === "1" ||
          selected?.id?.split("_")[2] === "2")
      ) {
        setHeadCells(
          headCells.map((head) => {
            return {
              ...head,
              visible:
                head?.id === selected?.id ||
                selected?.id?.split("_")[2] === head?.id?.split("_")[2]
                  ? !selected?.visible
                  : head?.visible,
            };
          })
        );
      } else {
        setHeadCells(
          headCells.map((head) => {
            return {
              ...head,
              visible:
                head?.id === selected?.id ? !selected?.visible : head?.visible,
            };
          })
        );
      }
    } else {
      setHeadCells(
        headCells.map((head) => {
          return {
            ...head,
            visible:
              head?.id === selected?.id ? !selected?.visible : head?.visible,
          };
        })
      );
    }
  };
  const handleSelect = () => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible: !isAllSelected ? false : true,
        };
      })
    );
  };
  const isAllSelected = headCells?.find((el) => !el?.visible);

  const handleChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const checkPendingProcess = () => {
    if (dashboardType === "input3") {
      return inputPendingProcess;
    }

    if (dashboardType === "truck") {
      return pendingProcess;
    }
    return false;
  };

  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(
              theme.palette.primary.main,
              theme.palette.action.activatedOpacity
            ),
        }),
      }}
    >
      <Button
        sx={{
          background: (theme) => theme.palette.grey2.main,
          flexDirection:
            localStorage.getItem("language") === "he" ? "row-reverse" : "row",
        }}
        startIcon={
          <img
            style={{
              marginLeft:
                localStorage.getItem("language") === "he" ? "9px" : "0px",
            }}
            alt="showing"
            src={showingIcon}
          />
        }
        onClick={handleClick}
      >
        <Typography fontSize={"small"} textTransform={"capitalize"}>
          {translate("Showing")}
        </Typography>
      </Button>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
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
          >
            <Button onClick={handleSelect} fullWidth>
              <Typography5>
                {isAllSelected
                  ? `${translate("Select")} ${translate("all")}`
                  : translate("DESELECT_ALL")}
              </Typography5>
            </Button>
          </Box>

          {headCells?.map((head) => (
            <FormControlLabel
              sx={{
                flexDirection: "row-reverse",
                marginRight: 0,
                marginLeft: "0",
                justifyContent: "space-between",
              }}
              control={
                <StyledCheckbox
                  isActive={head?.visible}
                  checked={head?.visible}
                  onClick={() => hideHeader(head)}
                />
              }
              label={<CheckboxLabel>{head?.label}</CheckboxLabel>}
            />
          ))}
        </Box>
      </Popover>
      <ReportFilter />

      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={tabValue}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab
            label={
              <Box display={"flex"} alignItems={"center"}>
                <StyledCheckbox isActive={true} checked={tabValue === 0} />
                <Typography textTransform={"capitalize"} fontSize={"medium"}>
                  {" "}
                  {translate("Summary_Reports")}
                </Typography>
              </Box>
            }
          />
          <Tab
            label={
              <Box display={"flex"} alignItems={"center"}>
                <StyledCheckbox isActive={true} checked={tabValue === 1} />
                <Typography textTransform={"capitalize"} fontSize={"medium"}>
                  {" "}
                  {translate("Main_Reports")}
                </Typography>
              </Box>
            }
          />
          <Tab
            label={
              <Box display={"flex"} alignItems={"center"}>
                <StyledCheckbox isActive={true} checked={tabValue === 2} />
                <Typography textTransform={"capitalize"} fontSize={"medium"}>
                  {" "}
                  {translate("Detailed_Reports")}
                </Typography>
              </Box>
            }
          />
        </Tabs>
      </Box>
      {/* <FormGroup>
        <Stack direction="row" spacing={1} alignItems="center">

          <CustomSwitch checked={detailedReports} onChange={() => {
            setDetailedReports(!detailedReports)
          }} inputProps={{ 'aria-label': 'ant design' }} />

        </Stack>
      </FormGroup> */}
      <div style={{ flexGrow: 1 }} />
      <Box wi dth={"1px"} height={"20px"} bgcolor={"black"} m={"0 8px"}></Box>
      {
        <FormGroup>
          <Stack
            direction={
              localStorage.getItem("language") === "he" ? "row-reverse" : "row"
            }
            spacing={1}
            alignItems="center"
          >
            <Typography
              sx={{
                marginRight:
                  localStorage.getItem("language") === "he" ? "8px" : "0",
              }}
              fontSize={"small"}
            >
              {" "}
              {}
            </Typography>

            <CustomSwitch
              checked={
                tabValue === 0
                  ? allEvents1
                  : tabValue === 1
                  ? allEvents2
                  : allEvents3
              }
              onChange={() => {
                // tabValue === 0 ?
                //   setAllEvents1(!allEvents1)
                //   :
                //   tabValue === 1 ?
                //     setAllEvents2(!allEvents2)
                //     :
                //     setAllEvents3(!allEvents3)
              }}
              inputProps={{ "aria-label": "ant design" }}
            />
            <Typography fontSize={"small"}>
              {" "}
              {translate("All_events")}
            </Typography>
          </Stack>
        </FormGroup>
      }

      <Share
        allEvents={
          tabValue === 0 ? allEvents1 : tabValue === 1 ? allEvents2 : allEvents3
        }
        filterParamsData={props.filterParamsData}
        selected={selected}
        rows={rows}
        page={page}
        order={order}
        sort={orderBy}
        rowsPerPage={rowsPerPage}
        detailedReports={detailedReports}
        type={tabValue === 0 ? "summary" : tabValue === 1 ? "detailed" : "main"}
        altEvent={altEvent}
        headers={headers}
        allowAll={allowAll}
        headCells={headCells}
      />

      {/* <Button variant="outlined" sx={{ ml: 2 }}
        onClick={() => generateDoc('pdf')}
        disabled={loading}
      >
        Save as PDF
      </Button> */}

      {tabValue === 0 && (
        <Button
          variant="outlined"
          sx={{ ml: 2, textDecoration: "none" }}
          onClick={() => generateDoc()}
          disabled={pendingTask || loading || checkPendingProcess()}
        >
          {pendingTask || checkPendingProcess()
            ? "Generating"
            : translate("Download Report")}
        </Button>
      )}
    </Toolbar>
  );
}

EnhancedTableToolbar.propTypes = {
  numSelected: PropTypes.number.isRequired,
};

const StyledMenu = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    color:
      theme.palette.mode === "light"
        ? "rgb(55, 65, 81)"
        : theme.palette.grey[300],
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      "&:active": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity
        ),
      },
    },
  },
}));

const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <Button {...other} />;
})(({ theme, expand }) => ({
  textTransform: "none",
  "& .MuiButton-endIcon": {
    transform: !expand ? "rotate(0deg)" : "rotate(180deg)",
    marginLeft: "auto",
    transition: theme.transitions.create("transform", {
      duration: theme.transitions.duration.shortest,
    }),
  },
}));

export function TreeTable(props) {
  const {
    row,
    onClick,
    isItemSelected,
    labelId,
    headCells,
    reportsData,
    noCheckbox,
  } = props;

  const [expanded, setExpanded] = React.useState(false);

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };
  const handleCopy = (row) => {
    console.log("row", row, row?.EVENT_ID, row["EVENT_ID"]);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(row?.EVENT_ID);
    } else {
      var textArea = document.createElement("textarea");
      textArea.value = row["EVENT_ID"];
      textArea.style.position = "fixed"; //avoid scrolling to bottom
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();

      try {
        var successful = document.execCommand("copy");
        toast.success("Event Id copied.");
      } catch (err) {
        console.log(err);
      }

      document.body.removeChild(textArea);
      return;
    }
  };

  const liftScores = {
    BEGIN: 10,
    MIDDLE: 20,
    END: 30,
  };
  return (
    <>
      <ToastContainer />

      <TableRow
        hover
        role="checkbox"
        aria-checked={isItemSelected}
        tabIndex={-1}
        key={row.name}
        selected={isItemSelected}
      >
        {!noCheckbox && (
          <TableCell padding="checkbox">
            <Checkbox
              onClick={(event) => onClick(event, row.EVENT_ID ?? row.LIFT_ID)}
              color="primary"
              checked={isItemSelected}
              inputProps={{
                "aria-labelledby": labelId,
              }}
            />
          </TableCell>
        )}

        {headCells
          ?.filter((el) => el?.visible)
          .map((head) =>
            head.nestedLayout && !!head.nestedLayout.length ? (
              head.nestedLayout
                ?.filter((el) => el?.visible)
                .map((nestedHead, i) => (
                  <TableCell
                    sx={{
                      borderLeft:
                        i === 0 ? "1px solid rgba(224, 224, 224, 1)" : "none",
                      borderRight:
                        i === 0 ? "1px solid rgba(224, 224, 224, 1)" : "none",
                    }}
                    align="center"
                  >
                    {row[nestedHead?.id]}
                  </TableCell>
                ))
            ) : head?.id === "EVENT_ID" ? (
              <TableCell component="th" id={labelId} scope="row" padding="none">
                {
                  <>
                    <ExpandMore
                      expand={expanded}
                      onClick={handleExpandClick}
                      endIcon={<ExpandMoreIcon />}
                      aria-expanded={expanded}
                      aria-label="show more"
                      disableRipple
                    >
                      {row[head?.id] ?? "-"}
                    </ExpandMore>
                  </>
                }

                <IconButton onClick={() => handleCopy(row)}>
                  <ContentCopy sx={{ width: "14px", height: "14px" }} />
                </IconButton>
              </TableCell>
            ) : head?.id === "TOTAL_BINS" ? (
              <TableCell align="right">{row["TOTAL_BINS"] ?? "-"}</TableCell>
            ) : head?.id === "actions" ? (
              <TableCell align="right">
                <Button
                  id="demo-customized-button"
                  aria-controls={open ? "demo-customized-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? "true" : undefined}
                  variant="contained"
                  disableElevation
                  onClick={handleClick}
                  endIcon={<KeyboardArrowDownIcon />}
                >
                  Options
                </Button>
                <StyledMenu
                  id="demo-customized-menu"
                  MenuListProps={{
                    "aria-labelledby": "demo-customized-button",
                  }}
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                >
                  <MenuItem onClick={handleClose} disableRipple>
                    <EditIcon />
                    Edit
                  </MenuItem>
                  <MenuItem onClick={handleClose} disableRipple>
                    <FileCopyIcon />
                    Duplicate
                  </MenuItem>
                  <Divider sx={{ my: 0.5 }} />
                  <MenuItem onClick={handleClose} disableRipple>
                    <ArchiveIcon />
                    Archive
                  </MenuItem>
                  <MenuItem onClick={handleClose} disableRipple>
                    <MoreHorizIcon />
                    More
                  </MenuItem>
                </StyledMenu>
              </TableCell>
            ) : head?.id.includes("START_TIME") ||
              head?.id.includes("END_TIME") ||
              head?.id.includes("EVENT_START") ||
              head?.id.includes("EVENT_END") ? (
              <TableCell align="right">
                {moment(row[head?.id]).format("YYYY-MM-DD, HH:mm:ss")}
              </TableCell>
            ) : (
              <TableCell align="right">{row[head?.id]}</TableCell>
            )
          )}

        {/* <TableCell component="th" id={labelId} scope="row" padding="none">
          {row['PIC_URLS'] && row['PIC_URLS'].length > 0 ? (
            <>
              <ExpandMore
                expand={expanded}
                onClick={handleExpandClick}
                endIcon={<ExpandMoreIcon />}
                aria-expanded={expanded}
                aria-label="show more"
                disableRipple
              >
                {row['EVENT_ID']}
              </ExpandMore>
            </>
          ) : (
            row['EVENT_ID']
          )}
        </TableCell>
        <TableCell align="right">{row['CITY']}</TableCell>
        <TableCell align="right">{row['ZONE']}</TableCell>
        <TableCell align="right">{row['PLATE_ID']}</TableCell>
        <TableCell align="right">{row['START_TIME']}</TableCell>
        <TableCell align="right">{row['END_TIME']}</TableCell>
        <TableCell align="right">{row['BIN_UNIQUE']}</TableCell>
        <TableCell align="right">
          <Button
            id="demo-customized-button"
            aria-controls={open ? 'demo-customized-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            variant="contained"
            disableElevation
            onClick={handleClick}
            endIcon={<KeyboardArrowDownIcon />}
          >
            Options
          </Button>
          <StyledMenu
            id="demo-customized-menu"
            MenuListProps={{
              'aria-labelledby': 'demo-customized-button'
            }}
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
          >
            <MenuItem onClick={handleClose} disableRipple>
              <EditIcon />
              Edit
            </MenuItem>
            <MenuItem onClick={handleClose} disableRipple>
              <FileCopyIcon />
              Duplicate
            </MenuItem>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem onClick={handleClose} disableRipple>
              <ArchiveIcon />
              Archive
            </MenuItem>
            <MenuItem onClick={handleClose} disableRipple>
              <MoreHorizIcon />
              More
            </MenuItem>
          </StyledMenu>
        </TableCell> */}
      </TableRow>
      {expanded ? (
        <TableRow>
          <TableCell colSpan="8">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>{translate("Lift Status")}</TableCell>
                  <TableCell>{translate("Position")}</TableCell>
                  <TableCell>{translate("Capacity")}</TableCell>
                  <TableCell>{translate("Color")}</TableCell>
                  <TableCell>{translate("Size")}</TableCell>
                  <TableCell>{translate("Category Picture Url")}</TableCell>
                  <TableCell>{translate("Category Video Url")}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {reportsData[row["EVENT_ID"]] &&
                  reportsData[row["EVENT_ID"]]
                    .sort((a, b) => {
                      return liftScores[a["LIFT_STATUS"]] >
                        liftScores[b["LIFT_STATUS"]]
                        ? 1
                        : -1;
                    })
                    .map((event) => (
                      <TableRow>
                        <TableCell>{event["LIFT_STATUS"] ?? "-"}</TableCell>
                        <TableCell>{event["BIN_POSITION"] ?? "-"}</TableCell>
                        <TableCell>{event["BIN_CAPACITY"] ?? "-"}</TableCell>
                        <TableCell>{event["BIN_COLOR"] ?? "-"}</TableCell>
                        <TableCell>{event["BIN_SIZE"] ?? "-"}</TableCell>
                        <TableCell>
                          {(event["BIN_COLOR_URL"] ||
                            event["BIN_POSITION_URL"] ||
                            event["BIN_SIZE_URL"] ||
                            event["PIC_URL"]) && (
                            <a
                              href={
                                event["BIN_COLOR_URL"] ??
                                event["BIN_POSITION_URL"] ??
                                event["BIN_SIZE_URL"] ??
                                event["PIC_URL"]
                              }
                              target="_blank"
                              rel="noreferrer"
                            >
                              <LazyLoadImage
                                alt={"img"}
                                src={
                                  event["BIN_COLOR_URL"] ??
                                  event["BIN_POSITION_URL"] ??
                                  event["BIN_SIZE_URL"] ??
                                  event["PIC_URL"]
                                }
                                width={"148px"}
                                height={"148px"}
                                effect="blur"
                              />
                            </a>
                          )}
                        </TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    ))}

                {/* {row['PIC_URL'].map((row1) => {
                    if (row1['urls'].length > 0) {
                      return row1['urls'].map((row2) => {
                        return (
                          <TableRow>
                            <TableCell>{row1['class_name']}</TableCell>
                            <TableCell>{row2['value']}</TableCell>
                            <TableCell>
                              <a
                                href={row2['url']}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <LazyLoadImage
                                  alt={row2['value']}
                                  src={row2['url']}
                                  width={'148px'}
                                  height={'148px'}
                                  effect="blur"
                                />

                              </a>
                            </TableCell>
                            <TableCell>{ }</TableCell>
                          </TableRow>
                        );
                      });
                    }

                    return (
                      <TableRow>
                        <TableCell>{row1['class_name']}</TableCell>
                        <TableCell>{ }</TableCell>
                        <TableCell>{ }</TableCell>
                        <TableCell>{ }</TableCell>
                      </TableRow>
                    );
                  })} */}
              </TableBody>
            </Table>
          </TableCell>
        </TableRow>
      ) : null}
    </>
  );
}
