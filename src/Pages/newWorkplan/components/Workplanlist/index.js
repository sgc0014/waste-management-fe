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
} from "@mui/material";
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
  fetchWorkplanDetails,
  onGetDetailedWorkplan,
  onGetSummaryWorkplan,
  onSaveNote,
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
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filterAnchor, setFilterAnchor] = React.useState(null);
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

  useEffect(() => {
    dispatch(fetchWorkplan());
  }, []);

  const [page, setPage] = React.useState(1);
  const handleChange = (event, value) => {
    setPage(value);

    dispatch(compareWorkplan(value, 10));
  };

  const [period, setPeriod] = React.useState("Today");

  const handlePeriod = (event) => {
    setPeriod(event.target.value);
  };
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
              value={""}
              onChange={(e) => {}}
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
                  p={"5px 19px 10px 5px"}
                ></Box>
                Filter options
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
                  <StyledTypo> Customer</StyledTypo>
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
              {workplanList && workplanList.map(workplan => (
                <TableRow hover
                  onClick={() => {
                    dispatch(
                      setWorkplanAllFilter(
                        {
                          selectedWorkplan: workplan,
                        },
                        []
                      )
                    );
                    dispatch(
                      fetchWorkplanDetails()
                    )
                  }}
                  role="checkbox" tabIndex={-1}>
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
