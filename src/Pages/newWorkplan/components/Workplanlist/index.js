import {
  Box,
  Card,
  FormControlLabel,
  IconButton,
  InputAdornment,
  LinearProgress,
  Pagination,
  PaginationItem,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  styled,
  Button,
  ClickAwayListener,
} from "@mui/material";
import CalendarTodayIcon from "@/assets/images/calendar.svg";
import { setAllFilter } from "@/Redux/Action/mapAction";
import { filterStart } from "@/Redux/Action/mapAction";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { FilterAlt } from "@mui/icons-material";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AdapterMoment } from "@/Components/DatePickers/AdapterMoment";
import {
  compareWorkplan,
  fetchWorkplanActualRoute,
  fetchWorkplanDetails,
  onGetDetailedWorkplan,
  onGetSummaryWorkplan,
  onSaveNote,
  onSelectCurrentWorkplan,
  setWorkplanAllFilter,
} from "../../../../Redux/Action/workplanAction";

import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";

import EditIcon from "@mui/icons-material/Edit";

import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";

import { toast } from "react-toastify";
import axios1, { API } from "../../../../axiosConfig1";
import { Search } from "@mui/icons-material";
import { translate } from "@/helpers/common";
import { fetchWorkplan } from "@/Redux/Action/newWorkplanAction";
import { getWorkplanType } from "@/Helper";
import FilterCalendar from "./FilterCalendar";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { handleChangeSidebar } from "@/Redux/Action/uiAction";
import { FillButton } from "@/Components/Buttons";
import CustomMultiSelect from "@/Components/CustomMultiSelect/CustomMultiSelect";

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey3.main,
  textTransform: "uppercase",
  fontSize: "12px",
  fontWeight: 600,
}));
const StyledBox = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  borderRadius: "50%",
  width: "40px",
  height: "40px",
  border: "1px solid #BFC0CC",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));
const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey4.main,
  fontSize: "14px",
}));
const StyledFormControlLabel = styled((props) => {
  const { ...other } = props;
  return <FormControlLabel {...other} />;
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));

function WorkpanReportList({ setWorkplanMode }) {
  const {
    selectedVechile,
    vechiles,
    selectedDate: { dateFrom },
  } = useSelector((state) => state.mapReducer);

  const { cityData } = useSelector((state) => state.workplanReducer);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filterAnchor, setFilterAnchor] = React.useState(null);
  const [search, setSearch] = useState("");

  const [CustomersOptions, setCustomersOptions] = useState([]);
  const [selectedCity, setSelectedCity] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState([]);
  console.log("location", cityData);



  const filterOpen = Boolean(filterAnchor);
  const handleFilterClick = (event) => {
    setFilterAnchor(event.currentTarget);
  };
  const handleFilterClose = () => {
    setFilterAnchor(null);
  };
  const dispatch = useDispatch();
  const {
    compareWorkplan: { compareWorkplanList, totalCount },
  } = useSelector((state) => state.workplanReducer);

  const { workplanList } = useSelector((state) => state.newWorkplanReducer);
  const { start_date } = useSelector((state) => state.workplanReducer);

  useEffect(() => {
    dispatch(fetchWorkplan());
  }, []);

  const [page, setPage] = React.useState(1);
  const handleChange = (event, value) => {
    setPage(value);

    dispatch(compareWorkplan(value, 10));
  };

  const [period, setPeriod] = React.useState("Today");
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = (event) => {
    setIsOpen(false);
  };

  const anchorRef = React.useRef < HTMLDivElement > null;

  const handlePeriod = (event) => {
    setPeriod(event.target.value);
  };

  const handleSelectWorkplan = (workplan) => {
    dispatch(onSelectCurrentWorkplan(workplan));
  };

  React.useEffect(() => {
    console.log("dispatch data", search);
  }, [search]);

  const workplanType = [
    { value: "open", name: translate("ACTIVE"), color: "#41C76D" }, //workplan executed
    { value: "active", name: translate("IN PROGRESS"), color: "#3292EB" }, //workplan currently in_progress
    { value: "completed", name: translate("INACTIVE"), color: "#EF0C1A" }, //workplan ended
    { value: "in_active", name: translate("FINISHED"), color: "#7239EA" }, //workplan not scheduled for today or not executed
  ];
  console.log("location");

  return (
    <Card sx={{ height: "100%" }}>
      <Box p={"30px 10px"}>
        <Box
          sx={{
            display: "flex",
            gap: "5px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
          textAlign={"left"}
        >
          <Typography>Workplan List</Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <TextField
              sx={{
                maxWidth: "250px",
                mr: "10px",
                backgroundColor: "#F5F8FA",
                height: "44px",
                outline: "none",
                borderRadius: "6px",
                fontSize: "13px",
                border: "none !important",
                textAlign: "left",

                "& fieldset": {
                  borderWidth: 0,
                },
              }}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              variant="outlined"
              placeholder={"Search Workplans"}
              InputProps={{
                startAdornment: (
                  <InputAdornment
                    position="start"
                    size={"14"}
                    color={"#B5B5C3"}
                  >
                    <Search />
                  </InputAdornment>
                ),
                style: { height: "100%" },
              }}
            />

            <Button
              variant=""
              className="btn btn-filter"
              onClick={handleFilterClick}
            >
              <FilterAlt style={{ marginRight: "6px" }} /> Filter
            </Button>

            <Popover
              id={"1"}
              open={filterOpen}
              anchorEl={filterAnchor}
              onClose={handleFilterClose}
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
                  padding: "10px 2px 2px 19px",
                  width: "263px",
                },
              }}
            >
              <Box display={"flex"} flexDirection={"column"}>
                <Box
                  display={"flex"}
                  gap={"10px"}
                  alignItems={"center"}
                  p={"0px 19px 10px 5px"}
                ></Box>
                <Typography>Advanced Search</Typography>
                <Box sx={{ margin: "1.5rem 0 1rem 0" }}>
                  <TextField
                    sx={{
                      maxWidth: "250px",
                      mr: "1rem",
                      backgroundColor: "#F5F8FA",
                      height: "44px",
                      outline: "none",
                      borderRadius: "6px",
                      fontSize: "13px",
                      border: "none !important",
                      textAlign: "left",

                      "& fieldset": {
                        borderWidth: 0,
                      },
                    }}
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                    }}
                    variant="outlined"
                    placeholder={"Search Workplans"}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment
                          position="start"
                          size={"14"}
                          color={"#B5B5C3"}
                        >
                          <Search />
                        </InputAdornment>
                      ),
                      style: { height: "100%" },
                    }}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    marginRight: "1rem",
                    flexDirection: "column",
                    gap: ".7rem",
                  }}
                >
                  <FormControl sx={{ minWidth: "100%" }} size="small">
                    {/* <InputLabel id="demo-select-small-label">Age</InputLabel> */}
                    <Select
                      labelId="demo-select-small-label"
                      id="demo-select-small"
                      value={period}
                      placeholder="Customer"
                      onChange={handlePeriod}
                      sx={{ color: "#B5B5C3" }}
                    >
                      <MenuItem value={"Today"}>Today</MenuItem>
                      <MenuItem value={"This Week"}>This Week</MenuItem>
                      <MenuItem value={"This Month"}>This Month</MenuItem>
                      <MenuItem value={"This Year"}>This Year</MenuItem>
                    </Select>
                  </FormControl>

                  <CustomMultiSelect
                    options={(cityData)}
                    displayValue="name"
                    placeholder="City / area"
                    selectedValues={selectedCity}
                    onSelect={(data) => setSelectedCity(data)}
                    onRemove={(data) => setSelectedCity(data)}
                  />
                  {console.log("selectedStatus", selectedStatus, workplanType)}
                  <CustomMultiSelect
                    options={(workplanType)}
                    displayValue="name"
                    placeholder="Status"
                    selectedValues={selectedStatus}
                    onSelect={(data) => setSelectedStatus(data)}
                    onRemove={(data) => setSelectedStatus(data)}
                  />
                  <FormControl sx={{ width: "100%" }} size="small">
                    {/* <InputLabel id="demo-select-small-label">Age</InputLabel> */}
                    <Select
                      labelId="demo-select-small-label"
                      id="demo-select-small"
                      value={period}
                      placeholder="City/Area"
                      onChange={handlePeriod}
                      sx={{ color: "#B5B5C3" }}
                    >
                      <MenuItem value={"Today"}>Today</MenuItem>
                      <MenuItem value={"This Week"}>This Week</MenuItem>
                      <MenuItem value={"This Month"}>This Month</MenuItem>
                      <MenuItem value={"This Year"}>This Year</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl sx={{ width: "100%" }} size="small">
                    {/* <InputLabel id="demo-select-small-label">Age</InputLabel> */}
                    <Select
                      labelId="demo-select-small-label"
                      id="demo-select-small"
                      value={period}
                      placeholder="Status"
                      onChange={handlePeriod}
                      sx={{ color: "#B5B5C3" }}
                    >
                      <MenuItem value={"Today"}>Today</MenuItem>
                      <MenuItem value={"This Week"}>This Week</MenuItem>
                      <MenuItem value={"This Month"}>This Month</MenuItem>
                      <MenuItem value={"This Year"}>This Year</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
                <Box sx={{ marginRight: "1rem" }}>
                  <Box>
                    <LocalizationProvider dateAdapter={AdapterMoment}>
                      <Typography fontWeight={400} sx={{ margin: ".5rem 0" }}>
                        {translate("Last Executed")}
                      </Typography>
                      <ClickAwayListener onClickAway={handleClose}>
                        <DatePicker
                          ref={anchorRef}
                          value={start_date}
                          onChange={(newValue) => {
                            dispatch(
                              setWorkplanAllFilter({
                                start_date:
                                  moment(newValue).format("YYYY-MM-DD"),
                              })
                            );
                            setIsOpen(false);
                          }}
                          InputProps={{
                            style: {
                              flexDirection: "row-reverse",
                            },
                          }}
                          components={{
                            OpenPickerIcon: CalendarTodayIcon,
                          }}
                          PopoverProps={{
                            onClose: () => {
                              setIsOpen(false);
                            },
                          }}
                          onClose={() => {
                            setIsOpen(true);
                          }}
                          open={isOpen}
                          renderInput={(params) => (
                            <TextField
                              onClick={() => {
                                setIsOpen(true);
                              }}
                              {...params}
                              size="small"
                            />
                          )}
                        />
                      </ClickAwayListener>
                    </LocalizationProvider>
                  </Box>
                  <Box sx={{ margin: "1rem 0" }}>
                    <FillButton>Apply</FillButton>
                  </Box>
                </Box>
              </Box>
            </Popover>
          </Box>
          <Box
            p={"18px 0"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"flex-start"}
          >
            <Box sx={{ marginRight: "5px", maxWidth: "250px" }}>
              <FilterCalendar />
            </Box>
            <Box style={{ maxWidth: "200px" }}>
              <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                {/* <InputLabel id="demo-select-small-label">Age</InputLabel> */}
                <Select
                  labelId="demo-select-small-label"
                  id="demo-select-small"
                  value={period}
                  placeholder="Today"
                  onChange={handlePeriod}
                  sx={{ color: "#B5B5C3" }}
                >
                  <MenuItem value={"Today"}>Today</MenuItem>
                  <MenuItem value={"This Week"}>This Week</MenuItem>
                  <MenuItem value={"This Month"}>This Month</MenuItem>
                  <MenuItem value={"This Year"}>This Year</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer sx={{ maxHeight: 350 }}>
          <Table
            sx={{ minWidth: 500 }}
            aria-labelledby="tableTitle"
            size={"medium"}
            key={10}
            stickyHeader
          >
            <TableHead>
              <TableRow>
                <TableCell>
                  <StyledTypo> Workplan Name</StyledTypo>
                </TableCell>
                <TableCell>
                  <StyledTypo>Customer</StyledTypo>
                </TableCell>
                <TableCell>
                  <StyledTypo>City / Area</StyledTypo>
                </TableCell>
                <TableCell>
                  <StyledTypo>Last Executed</StyledTypo>
                </TableCell>
                <TableCell>
                  <StyledTypo>Status</StyledTypo>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {workplanList &&
                workplanList.map((workplan) => (
                  <TableRow
                    hover
                    onClick={() => {
                      handleSelectWorkplan(workplan);
                    }}
                    role="checkbox"
                    tabIndex={-1}
                  >
                    <TableCell>
                      <StyledTypo1> {workplan?.name}</StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <StyledTypo1>Customer A</StyledTypo1>
                    </TableCell>

                    <TableCell>
                      <StyledTypo1> {!!workplan?.city_list}</StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <StyledTypo1>
                        {moment(workplan?.last_schedule_date).format(
                          "D MMM YYYY"
                        )}
                      </StyledTypo1>
                    </TableCell>
                    <TableCell>
                      <Box
                        p={"10px"}
                        borderRadius={"20px"}
                        sx={{
                          border: (theme) =>
                            `1px solid ${theme.palette.success.main}`,
                          borderRadius: "6px",
                          color: "success.main",
                          textAlign: "center",
                        }}
                      >
                        {workplan?.status
                          ? getWorkplanType[workplan?.status] ?? "open"
                          : "-"}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              <TableRow hover role="checkbox" tabIndex={-1}>
                <TableCell>
                  <StyledTypo1> {"Workplan 1"}</StyledTypo1>
                  <Typography
                    sx={{ fontSize: "11px", color: "rgba('#7E8299',0.6)" }}
                  >
                    Created by{" "}
                    <span style={{ color: "#7E8299" }}>Jonathan</span>
                  </Typography>
                </TableCell>
                <TableCell>
                  <StyledTypo1>Customer A</StyledTypo1>
                </TableCell>

                <TableCell>
                  <StyledTypo1>City Name</StyledTypo1>
                </TableCell>
                <TableCell>
                  <StyledTypo1>{moment().format("YYYY-MM-DD")}</StyledTypo1>
                </TableCell>
                <TableCell>
                  <Box
                    p={"10px"}
                    borderRadius={"20px"}
                    sx={{
                      border: (theme) =>
                        `1px solid ${theme.palette.success.main}`,
                      borderRadius: "6px",
                      color: "success.main",
                      textAlign: "center",
                    }}
                  >
                    Completed
                  </Box>
                </TableCell>
              </TableRow>
              <TableRow hover role="checkbox" tabIndex={-1}>
                <TableCell>
                  <StyledTypo1> {"Workplan 1"}</StyledTypo1>
                </TableCell>
                <TableCell>
                  <StyledTypo1>Customer A</StyledTypo1>
                </TableCell>

                <TableCell>
                  <StyledTypo1>City Name</StyledTypo1>
                </TableCell>
                <TableCell>
                  <StyledTypo1>{moment().format("YYYY-MM-DD")}</StyledTypo1>
                </TableCell>
                <TableCell>
                  <Box
                    p={"10px"}
                    borderRadius={"20px"}
                    sx={{
                      border: (theme) =>
                        `1px solid ${theme.palette.yellow.main}`,
                      borderRadius: "6px",
                      color: "yellow.main",
                      textAlign: "center",
                    }}
                  >
                    Inactive
                  </Box>
                </TableCell>
              </TableRow>
              <TableRow hover role="checkbox" tabIndex={-1}>
                <TableCell>
                  <StyledTypo1> {"Workplan 1"}</StyledTypo1>
                </TableCell>
                <TableCell>
                  <StyledTypo1>Customer A</StyledTypo1>
                </TableCell>

                <TableCell>
                  <StyledTypo1>City Name</StyledTypo1>
                </TableCell>
                <TableCell>
                  <StyledTypo1>{moment().format("YYYY-MM-DD")}</StyledTypo1>
                </TableCell>
                <TableCell>
                  <Box
                    p={"10px"}
                    borderRadius={"20px"}
                    sx={{
                      border: (theme) =>
                        `1px solid ${theme.palette.violet1.main}`,
                      borderRadius: "6px",
                      color: "violet1.main",
                      textAlign: "center",
                    }}
                  >
                    In Progress
                  </Box>
                </TableCell>
              </TableRow>
              <TableRow hover role="checkbox" tabIndex={-1}>
                <TableCell>
                  <StyledTypo1> {"Workplan 1"}</StyledTypo1>
                </TableCell>
                <TableCell>
                  <StyledTypo1>Customer A</StyledTypo1>
                </TableCell>

                <TableCell>
                  <StyledTypo1>City Name</StyledTypo1>
                </TableCell>
                <TableCell>
                  <StyledTypo1>{moment().format("YYYY-MM-DD")}</StyledTypo1>
                </TableCell>
                <TableCell>
                  <Box
                    p={"10px"}
                    borderRadius={"20px"}
                    sx={{
                      border: (theme) =>
                        `1px solid ${theme.palette.blue1.main}`,
                      borderRadius: "6px",
                      color: "blue1.main",
                      textAlign: "center",
                    }}
                  >
                    Active
                  </Box>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <Box
          pt={"10px"}
          pb={"10px"}
          pr={"10px"}
          display={"flex"}
          justifyContent={"end"}
        >
          <Box>
            <Pagination
              onChange={handleChange}
              renderItem={(params) => (
                <PaginationItem {...params} size="small" />
              )}
              color="primary"
              count={Math.ceil(2 / 10)}
            />
          </Box>
          {/* <Box display={'flex'} alignItems={'center'} gap={'10px'}>
          <Button variant={'contained'} color="inherit" endIcon={<DownloadIcon />} >Download</Button>
          <Button variant={'contained'} color="success" endIcon={<ShareIcon />} >Share</Button>
        </Box> */}
        </Box>
      </Box>
    </Card>
  );
}

const AddNote = ({ data }) => {
  const dispatch = useDispatch();
  const [note, setNote] = useState("");

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popper" : undefined;

  useEffect(() => {
    if (data?.NOTES && !!data?.NOTES.length) {
      setNote(data?.NOTES);
    } else {
      setNote("");
    }
  }, [data]);

  const handleAway = (e) => {
    setAnchorEl(null);
  };

  const handleSave = () => {
    dispatch(onSaveNote({ executedData: data, note }));
  };
  return (
    <Box
      sx={{ color: (theme) => theme.palette.success.main }}
      key={data?.WORK_PLAN_SCHEDULE_ID}
    >
      <button
        type="button"
        id="note"
        onClick={handleClick}
        style={{
          padding: ".7rem 1rem",
          outline: "none",
          border: "none",
          backgroundColor: "#BFC0CC",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          borderRadius: "10px",
        }}
      >
        <>
          {console.log(
            "executedData",
            data,
            data?.NOTES && !!data?.NOTES.length
          )}
          <span>
            {data?.NOTES && !!data?.NOTES.length ? "See Note" : "Add Note"}
          </span>{" "}
          <EditIcon sx={{ fontSize: "18px" }} />
        </>

        {/* MAKE IT FUNCTIONAL WHEN BE READ */}
        {/* <>
      <span>See Note</span>{" "}
      <NoteAddIcon sx={{ fontSize: "18px" }} />
      </> */}
      </button>
      <Popover
        onClose={handleAway}
        id={data?.WORK_PLAN_SCHEDULE_ID}
        open={open}
        anchorEl={anchorEl}
        transition
      >
        <Box>
          <Card style={{ boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)" }}>
            <Box p={"10px 15px"}>
              <TextField
                value={note}
                onChange={(e) => setNote(e.target.value)}
                autoFocus
                multiline
                placeholder={"Write your note here and then press save."}
                sx={{
                  border: "none",
                  "& fieldset": { border: "none" },
                  fontSize: "12px",
                }}
                minRows={5}
                InputProps={{
                  disableUnderline: true, // <== added this
                }}
              />

              <Box
                sx={{
                  textAlign: "end",
                  margin: "5px",
                }}
              >
                <IconButton onClick={handleSave}>
                  <SaveIcon sx={{ marginRight: "5px", cursor: "pointer" }} />
                </IconButton>
                <IconButton>
                  <CloseIcon onClick={() => setAnchorEl(false)} />
                </IconButton>
              </Box>
            </Box>
          </Card>
        </Box>
      </Popover>
    </Box>
  );
};

export default WorkpanReportList;
