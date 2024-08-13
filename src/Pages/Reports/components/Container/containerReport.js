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
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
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
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Toolbar from "@mui/material/Toolbar";
import { LazyLoadImage } from "react-lazy-load-image-component";
import showingIcon from "@/assets/images/showing.svg";

import {
  FormControlLabel,
  FormGroup,
  IconButton,
  Popover,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { Stack } from "@mui/system";
import _, { uniq } from "lodash";
import LayoutContainer from "../../../../Containers/DashboardLayout";

import { ContentCopy, Favorite, FavoriteBorderOutlined, FilterAlt } from "@mui/icons-material";
import { ToastContainer, toast } from "react-toastify";
import axios1, { API } from "../../../../axiosConfig1";
import CustomSwitch from "../CustomSwitch";

import moment from "moment";
import MainReport from "./containerMainReport";
import DetailedReport from "./containerDetailed";
import SummaryCityReport from "./ContainerSummaryCityReport";
import SummaryWorkplanReport from "./ContainerSummaryWorkplanReport";
import Share from "../Share";
import { setAllFilter } from "@/Redux/Action/filterAction";
import JsFileDownloader from "js-file-downloader";
import ReportFilter from "./ReportFilter";
import downloadReport from "@/assets/images/downloadReport.svg";
import { filterHeaderByGroupBy } from "@/Helper";
import ContainerMainCollection from "./containerMainCollection";
import FavoriteModal from "@/Containers/DashboardLayout/components/FavoriteModal";
import { useTranslation } from "react-i18next";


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
export default function ContainerReport() {
  const [tabValue, setTabValue] = React.useState(0);
  const {t:translate} = useTranslation()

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
    dashboardType,
    selectedType,
    selectedDriverClass,
    selectedRange,
    selectedContainers,
    selectContainerStatusOptions,
    selectedContainerCapacityOptions,
    selectBinWeightOptions,
    selectContainerTypeOptions,
    selectContainerWeightOptions,
    containers,
    containersData,
    selectPickup,
    containerTypeOptions,
    show_only_pickup_reason,
    show_only_collected_not_collected,
    show_only_capacity,
    show_only_status,
    selectedContainerGroup,
    containergroupResponse,
    selectedContainerFullnessOptions,
    selectedRegion,
    selectedSite,
  } = useSelector((state) => state.filterReducer);
  console.log("selectedDate", selectedDate);

  const { Cities } = useSelector((state) => state.cityReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);

  const authState = useSelector((state) => state.authReducer);

  const dispatch = useDispatch();

  const userCountry = authState?.AuthData?.country;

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

    const finalCity =
      !!selectedCity.length && !selectedCity.includes("all")
        ? selectedCity.reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalCityId =
      !!selectedCity.length && !!Cities.length
        ? !!Cities.filter((d) => selectedCity?.includes(d?.name)).length &&
          Cities.filter((d) => selectedCity?.includes(d?.name))
            .map((el) => el?.id)
            .reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalType = !!selectedType.length
      ? selectedType.reduce((f, s) => `${f}','${s}`)
      : `'all'`;
    const finalRegion = !!selectedRegion.length
      ? selectedRegion.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalRegionId =
      !!selectedRegion.length && !!Region.length
        ? !!Region.filter((d) => selectedRegion?.includes(d?.name)).length &&
          Region.filter((d) => selectedRegion?.includes(d?.name))
            .map((el) => el?.id)
            .reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalSite = !!selectedSite.length
      ? selectedSite.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalSiteId =
      !!selectedSite.length && !!Sites.length
        ? !!Sites.filter((d) => selectedSite?.includes(d?.name)).length &&
          Sites.filter((d) => selectedSite?.includes(d?.name))
            .map((el) => el?.id)
            .reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalVechile =
      !!selectedVechile.length && !selectedVechile.includes("all")
        ? !!selectedVechile.reduce((f, s) => `${f}','${s}`).length &&
          selectedVechile.reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalVehicleId =
      !!selectedVechile.length && !!Vehicles.length
        ? Vehicles.filter((d) =>
            selectedVechile?.includes(d?.vehicle_name)
          ).map((el) => el?.id)
        : undefined;
    const finalDriverClass = !!selectedDriverClass.length
      ? selectedDriverClass.reduce((f, s) => `${f}','${s}`)
      : undefined;

    const getSensorId = (array = []) => {
      return containersData
        .filter((el) => array.includes(el?.container_id))
        .map((data) => {
          return data?.sensor_id;
        });
    };

    let allContainerIdFromContainerGroup = [];
    if (!!selectedContainerGroup.length) {
      const selectedGroup = containergroupResponse.filter((el) =>
        selectedContainerGroup.includes(el?.name)
      );
      selectedGroup.map((el) => {
        allContainerIdFromContainerGroup = [
          ...allContainerIdFromContainerGroup,
          ...el?.containers.map((el) => el?.sensor_id),
        ];
        return el;
      });
    }

    const finalContainer =
      dashboardType === "containerGroup" &&
      !!allContainerIdFromContainerGroup.length
        ? allContainerIdFromContainerGroup.reduce((f, s) => `${f}','${s}`)
        : !!selectedContainers.length
        ? getSensorId(selectedContainers).reduce((f, s) => `${f}','${s}`)
        : undefined;

    const finalVolume = !!selectContainerWeightOptions.length
      ? selectContainerWeightOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalContainerFullness = !!selectedContainerFullnessOptions.length
      ? selectedContainerFullnessOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalStatus = !!selectContainerStatusOptions.length
      ? selectContainerStatusOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalCapacity = !!selectedContainerCapacityOptions.length
      ? selectedContainerCapacityOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalContainerType = !!selectContainerTypeOptions.length
      ? selectContainerTypeOptions.reduce((f, s) => `${f}','${s}`)
      : undefined;

    const finalPickup = !!selectPickup.length
      ? selectPickup.reduce((f, s) => `${f.toLowerCase()}','${s.toLowerCase()}`)
      : undefined;
    const finalShowPickup =
      show_only_pickup_reason && show_only_pickup_reason.length
        ? show_only_pickup_reason.reduce(
            (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
          )
        : undefined;
    const finalShowCollected =
      show_only_collected_not_collected &&
      show_only_collected_not_collected.length
        ? show_only_collected_not_collected.reduce(
            (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
          )
        : undefined;
    const finalShowcapacity =
      show_only_capacity && show_only_capacity.length
        ? show_only_capacity.reduce(
            (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
          )
        : undefined;
    const finalShowStatus =
      show_only_status && show_only_status.length
        ? show_only_status.reduce(
            (f, s) => `${f.toUpperCase()}','${s.toUpperCase()}`
          )
        : undefined;
    const params = {
      bin_type: undefined,
      zone_list: finalZone
        ? "'" + finalZone + "'"
        : dashboardType === "container"
        ? undefined
        : `'all'`,
      city_list: finalCity
        ? "'" + finalCity + "'"
        : dashboardType === "container"
        ? undefined
        : `'all'`,
      // city_list: finalType ? "'" + finalType + "'" : "all",
      imei: finalContainer ? "'" + finalContainer + "'" : `'all'`,
      zone_id_list: finalZoneId ? "'" + finalZoneId + "'" : undefined,
      city_id_list: finalCityId ? "'" + finalCityId + "'" : undefined,
      site: finalSite ? "'" + finalSite + "'" : undefined,
      site_id: finalSiteId ? "'" + finalSiteId + "'" : undefined,
      region: finalRegion ? "'" + finalRegion + "'" : undefined,
      region_id: finalRegionId ? "'" + finalRegionId + "'" : undefined,

      driver_list: finalDriverClass ? "'" + finalDriverClass + "'" : undefined,
      plate_id_list: finalVechile ? "'" + finalVechile + "'" : undefined,
      occurence_from: selectedDate?.dateFrom ?? "2022-01-01",
      occurence_to: selectedDate?.dateTo ?? "2022-01-01",
      total_volume: finalVolume ? "'" + finalVolume + "'" : undefined,
      capacity: finalCapacity ? "'" + finalCapacity + "'" : undefined,
      // collect_not_collect: finalContainerType ? "'" + finalContainerType + "'" : undefined,
      container_type: finalContainerType
        ? "'" + finalContainerType + "'"
        : undefined,
      status: finalStatus ? "'" + finalStatus + "'" : undefined,
      finalContainerFullness: finalContainerFullness
        ? "'" + finalContainerFullness + "'"
        : undefined,
      group_by: group_by
        ? `${group_by?.value === "plate" ? "license_plate" : group_by?.value}`
        : undefined,
      finalPickup: finalPickup ? "'" + finalPickup + "'" : undefined,
      show_only_pickup_reason: finalShowPickup
        ? "'" + finalShowPickup + "'"
        : undefined,
      show_only_collected_not_collected: finalShowCollected
        ? "'" + finalShowCollected + "'"
        : undefined,
      show_only_capacity: finalShowcapacity
        ? "'" + finalShowcapacity + "'"
        : undefined,
      show_only_status: finalShowStatus
        ? "'" + finalShowStatus + "'"
        : undefined,
      country: userCountry ?? "Israel",
      cid: authState?.userProfile?.view_by_customer_id ?? authState?.AuthData?.userDetails?.customer_id ?? undefined,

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
            <SummaryCityReport
              tabValue={tabValue}
              setTabValue={setTabValue}
              filterParamsData={filterParamsData}
            />
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            <ContainerMainCollection
              tabValue={tabValue}
              setTabValue={setTabValue}
              filterParamsData={filterParamsData}
            />
          </TabPanel>
          <TabPanel value={tabValue} index={2}>
            <SummaryWorkplanReport
              tabValue={tabValue}
              setTabValue={setTabValue}
              filterParamsData={filterParamsData}
            />
          </TabPanel>
          <TabPanel value={tabValue} index={3}>
            <MainReport
              tabValue={tabValue}
              setTabValue={setTabValue}
              filterParamsData={filterParamsData}
            />
          </TabPanel>
         
          <TabPanel value={tabValue} index={4}>
            <DetailedReport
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
              align={headCell.numeric ? "center" : "left"}
              padding={headCell.disablePadding ? "none" : "normal"}
              sortDirection={orderBy === headCell.id ? order : false}
              sx={{
                borderLeft:
                "1px solid #000",
                borderBottom: "1px solid #000",
                borderTop: "1px solid #000",

              }}
            >
              {headCell.sortable ? (
                <TableSortLabel
                  active={orderBy === headCell.id}
                  direction={orderBy === headCell.id ? order : "asc"}
                  onClick={createSortHandler(headCell.sortKey)}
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
  } = props;
  console.log("share", page);
  const {t:translate} = useTranslation()

  const [allEvents1, setAllEvents1] = React.useState(true);
  const [allEvents2, setAllEvents2] = React.useState(true);
  const [allEvents3, setAllEvents3] = React.useState(true);
  const [allEvents4, setAllEvents4] = React.useState(true);
  const [detailedReports, setDetailedReports] = React.useState(true);
  const [pendingTask, setPendingTask] = React.useState(null);
  const dispatch = useDispatch();

  const { containerPendingProcess,group_by,favorite,openFavModal } = useSelector(
    (state) => state.filterReducer
  );

  let allEvents =
    tabValue === 0
      ? allEvents1
      : tabValue === 1
      ? allEvents2
      : allEvents3
      ? allEvents3
      : allEvents4;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const hideHeader = (selected) => {
    setHeadCells(
      headCells.map((head) => {
        return {
          ...head,
          visible:
            head?.id === selected?.id ? !selected?.visible : head?.visible,
        };
      })
    );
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

  React.useEffect(() => {
    if (pendingTask) {
      toast.info("Please wait preparing your file.");
      getLinkForPending();
    }
  }, [pendingTask]);

  const setPendingProcess = (type) => {
    dispatch(
      setAllFilter({
        containerPendingProcess: type,
      })
    );
  };

  const getLinkForPending = async () => {
    try {
      setPendingProcess(true);
      const status = await axios1.get(
        allEvents
          ? `/api/oci/${pendingTask?.task_id}/status`
          : `/api/${pendingTask?.task_id}/status`
      );
      if (status?.data?.state === "SUCCESS") {
        setPendingTask(null);
        setPendingProcess(false);
        new JsFileDownloader({
          url: API.slice(0, -1) + status?.data?.path,
        });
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
    } catch (error) {
      setPendingTask(null);
      setPendingProcess(false);
      toast.error("Something went wrong.");
    }
  };

  const generateDoc = async () => {
    const filterQueryParams = props.filterParamsData();
    const rowsId =
      !selected.length &&
      !!rows.length &&
      rows.map((el) => (altEvent ? el?.LIFT_ID : el?.EVENT_ID));

    const finalEventId = !!selected.length
      ? selected.reduce((f, s) => `${f?.toLowerCase()}','${s?.toLowerCase()}`)
      : rowsId && !!rowsId.length
      ? rowsId.reduce((f, s) => `${f?.toLowerCase()}','${s?.toLowerCase()}`)
      : undefined;

    let finalHeaders = headers;

    console.log("headers", headers);
    finalHeaders = [
      ...headers.map((el) => {
        return el;
      }),
    ];

    const finalQuery = {
      ...filterQueryParams,
      offset: 9999999999,
      type: "email",
      file_format: "xls",
      page: !allEvents ? page : 1,
      order: order.toUpperCase(),
      sort: orderBy,
      columns_headers: uniq(filterHeaderByGroupBy(finalHeaders,group_by)),
      all_event: allEvents ? true : false,
      isHebrew: localStorage.getItem("language")
        ? localStorage.getItem("language") === "he"
          ? true
          : false
        : false,
    };

    axios1
      .post(
        allEvents
          ? "/api/container/summary_collection_report/download"
          : "/api/container/summary_collection_report/download",
        {
          ...finalQuery,
          all_event: allEvents ? true : false,
        }
      )
      .then((res) => {
        setPendingTask(res.data);
        setPendingProcess(true);

        handleClose();
      });
  };
  const favoriteSelected = favorite && favorite.type === "filter";
  const setOpenFavModal = (value)=>{
    dispatch(setAllFilter({
      openFavModal:value
    }))
  }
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
        mb:'25px'

      }}
    >
      <Button
        sx={{ background: (theme) => theme.palette.grey2.main }}
        startIcon={
          <img
            alt="showing"
            style={{
              marginLeft:
                localStorage.getItem("language") === "he" ? "9px" : "0px",
            }}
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
                {isAllSelected ? translate("Select") : translate("Deselect")}{" "}
                {translate("all")}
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
            sx={{ padding: "12px 4px" }}
            label={
              <Box display={"flex"} alignItems={"center"}>
                <StyledCheckbox isActive={true} checked={tabValue === 0} />
                <Typography textTransform={"capitalize"} fontSize={"small"}>
                  {" "}
                  {translate("Summary collection")}
                </Typography>
              </Box>
            }
          />
           <Tab
            sx={{ padding: "12px 4px" }}
            label={
              <Box display={"flex"} alignItems={"center"}>
                <StyledCheckbox isActive={true} checked={tabValue === 1} />
                <Typography textTransform={"capitalize"} fontSize={"small"}>
                  {" "}
                  {translate("Main Collection")}
                </Typography>
              </Box>
            }
          />
          <Tab
            sx={{ padding: "12px 4px" }}
            label={
              <Box display={"flex"} alignItems={"center"}>
                <StyledCheckbox isActive={true} checked={tabValue === 2} />
                <Typography textTransform={"capitalize"} fontSize={"small"}>
                  {" "}
                  {translate("Detailed Collection")}
                </Typography>
              </Box>
            }
          />
          <Tab
            sx={{ padding: "12px 4px" }}
            label={
              <Box display={"flex"} alignItems={"center"}>
                <StyledCheckbox isActive={true} checked={tabValue === 3} />
                <Typography textTransform={"capitalize"} fontSize={"small"}>
                  {" "}
                  {translate("Containers Summary")}
                </Typography>
              </Box>
            }
          />
         
          <Tab
            sx={{ padding: "12px 4px" }}
            label={
              <Box display={"flex"} alignItems={"center"}>
                <StyledCheckbox isActive={true} checked={tabValue === 4} />
                <Typography textTransform={"capitalize"} fontSize={"small"}>
                  {" "}
                  {translate("Containers Detailed")}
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
      {!hidePageEvents && (
        <FormGroup>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography fontSize={"small"}>
              {/* {translate("Page events")} */}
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
                //       ?
                //       setAllEvents3(!allEvents3)
                //       : setAllEvents4(!allEvents4)
              }}
              inputProps={{ "aria-label": "ant design" }}
            />
            <Typography fontSize={"small"}>
              {" "}
              {translate("All events")}
            </Typography>
          </Stack>
        </FormGroup>
      )}

      <Share
        allEvents={
          tabValue === 0 ? allEvents1 : tabValue === 1 ? allEvents2 : allEvents3
        }
        filterParamsData={props.filterParamsData}
        selected={selected}
        headCells={headCells}
        rows={rows}
        page={page}
        order={order}
        sort={orderBy}
        rowsPerPage={rowsPerPage}
        detailedReports={detailedReports}
        type={
          tabValue === 0
            ? "summaryCity"
            : tabValue === 1
            ?"mainCollection": 
            
             tabValue === 2
            ? "summaryWorkplan":
             tabValue === 3
            ? "main"
            : "detailed"
        }
        altEvent={altEvent}
        headers={headers}
        allowAll={true}
      />
      {tabValue === 0 && (
       
         <Button
         variant="outlined"
         endIcon={<img style={{margin:'0 5px'}} src={downloadReport} alt={'icon'} />}
         sx={{ ml: 2, textDecoration: "none",whiteSpace:'nowrap' }}
         onClick={() => generateDoc()}
         disabled={loading || pendingTask || containerPendingProcess}
       >
       {pendingTask || containerPendingProcess
           ? "Generating"
           : translate("Download")}
       </Button>
      )}
        <Button
          variant="outlined"
          onClick={()=> setOpenFavModal(true)}
          sx={{ ml: 2, textDecoration: "none", whiteSpace: "nowrap" }}

        >
       {favoriteSelected ?  <Favorite color="primary" /> : <FavoriteBorderOutlined color="primary" /> }
        </Button>
        <FavoriteModal
        open={openFavModal}
        setOpen={setOpenFavModal}
      />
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
  const {t:translate} = useTranslation()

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
      <TableRow
        hover
        role="checkbox"
        aria-checked={isItemSelected}
        tabIndex={-1}
        key={row.name}
        selected={isItemSelected}
      >
        {!noCheckbox && (
          <TableCell sx={{borderLeft:  "1px solid rgba(224, 224, 224, 1)"}} padding="checkbox">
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
            head?.id === "EVENT_ID" ? (
              <TableCell sx={{borderLeft:  "1px solid rgba(224, 224, 224, 1)"}} component="th" id={labelId} scope="row" padding="none">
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
              <TableCell sx={{borderLeft:  "1px solid rgba(224, 224, 224, 1)"}}>{row["TOTAL_BINS"] ?? "-"}</TableCell>
            ) : head?.id === "actions" ? (
              <TableCell sx={{borderLeft:  "1px solid rgba(224, 224, 224, 1)"}}>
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
              <TableCell sx={{borderLeft:  "1px solid rgba(224, 224, 224, 1)"}}>
                {moment(row[head?.id]).format("YYYY-MM-DD, HH:mm:ss")}
              </TableCell>
            ) : (
              <TableCell sx={{borderLeft:  "1px solid rgba(224, 224, 224, 1)"}}>{row[head?.id]}</TableCell>
            )
          )}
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
