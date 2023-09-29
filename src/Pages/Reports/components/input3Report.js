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
import _, { orderBy, uniq } from "lodash";
import LayoutContainer from "../../../Containers/DashboardLayout";

import axios1, { API } from "../../../axiosConfig1";
import CustomSwitch from "./CustomSwitch";
import Share from "./Share";
import { CheckBox, ContentCopy, FilterAlt } from "@mui/icons-material";
import { ToastContainer, toast } from "react-toastify";

import { CopyToClipboard } from "react-copy-to-clipboard";
import moment from "moment";
import { translate } from "./../../../helpers/common";
import DetailedReport from "./DetailedReport";
import SummaryReport from "./SummaryReport";
import MainReport from "./MainReport";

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
export default function Input3Report() {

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
    serialsList,
    selectSerial,
    inputVechiles,
    dashboardType

  } = useSelector((state) => state.filterReducer);

  const authState = useSelector((state) => state.authReducer);

  const dispatch = useDispatch();

  const filterParamsData = () => {
    const finalSerial = !!selectSerial.length
      ? selectSerial.reduce((f, s) => `${f}','${s}`)
      : !!serialsList.length
        ? serialsList.reduce((f, s) => `${f}','${s}`)
        : undefined;
    const finalZone = !!selectedZone.length
      ? selectedZone.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalCity = !!selectedCity.length
      ? selectedCity.reduce((f, s) => `${f}','${s}`)
      : undefined;
    const finalVechile = !!selectedVechile.length
      ? selectedVechile.reduce((f, s) => `${f}','${s}`)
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
      serial: finalSerial ? "'" + finalSerial + "'" : undefined,

      // zone_list: finalZone ? "'" + finalZone + "'" : undefined,
      city_list: finalCity ? "'" + finalCity + "'" : undefined,
      plate_id_list: finalVechile ? "'" + finalVechile + "'" : undefined,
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
              align={headCell.numeric ? "right" : "left"}
              padding={headCell.disablePadding ? "none" : "normal"}
              sortDirection={orderBy === headCell.id ? order : false}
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
            head?.id === "EVENT_ID" ? (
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
