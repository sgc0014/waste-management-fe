import CustomCheckbox from "@/Components/CustomCheckbox";
import {
  onSelectCurrentWorkplan,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { translate } from "@/helpers/common";
import { DateRange, Search } from "@mui/icons-material";
import {
  Box,
  Button,
  FormControlLabel,
  FormGroup,
  InputAdornment,
  Radio,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Divider,
  styled,
} from "@mui/material";
import Pagination from "@mui/material/Pagination";
import Typography from "@mui/material/Typography";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Detail from "../../../../Components/WorkplanDetail";
import {
  onFetchWorkplanStart,
  setAllFilter,
} from "../../../../Redux/Action/mapAction";
import offlineContainer from "../../../../assets/images/offlineContainer.svg";
import onlineContainer from "../../../../assets/images/onlineContainer.svg";
import FilterCalendar from "./FilterCalendar";
import FilterHeader from "./FilterHeader";
import FilterDestinations from "./FilterDestination";
import Expand from "./components/Expand";

const CustomBox = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ active }) => ({
  background: active ? "#fff" : "none",
  display: "inline-flex",
  alignItems: "center",
  borderRadius: active ? "8px" : "0",
  padding: "4px 12px 4px 12px",
  boxShadow: active ? "0px 2px 8px 0px #00000014" : 'none',
  borderRight: "1px solid #DEDEDE",
  cursor: "pointer",
  transition:'all .2s'
}));

function WorkplanList({ setZoom }) {
  const {
    workplan: { workplanlist: workplanList, total },
    workplanSearchType,
    workplanSearchValue,
  } = useSelector((state) => state.mapReducer);
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  // const { workplanList } = useSelector((state) => state.workplanReducer);
  const dispatch = useDispatch();

  const workplanType = [
    { value: "ACTIVE", label: translate("Active"), color: "#41C76D" }, //workplan executed
    { value: "IN_PROGRESS", label: translate("In Progress"), color: "#3292EB" }, //workplan currently in_progress
    { value: "DEACTIVATED", label: translate("Deactivated"), color: "#EF0C1A" }, //workplan ended
    { value: "ENDED", label: translate("Ended"), color: "#7239EA" }, //workplan not scheduled for today or not executed
  ];
  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");

  const {
    selectedDate: { dateFrom, dateTo }
  } = useSelector((state) => state.mapReducer);

  return (
    <div>
      <FilterDestinations setZoom={setZoom} />
      <Expand
    defaultValue={true}

        ExpandView={
          <Box
            p={"18px 0"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"flex-start"}
          >
            <FilterCalendar setZoom={setZoom} />
          </Box>
        }
        CollapseView={
          <Box display={"flex"} alignItems={"center"} gap={"4px"}>
            <DateRange />
            <Typography sx={{ color: (theme) => theme.palette.grey1.main }}>
            {dateTo ? dateTo :translate("Select Date")}

            </Typography>
          </Box>
        }
      />

      <WorkplanListTable
        workplanType={workplanType}
        page={page}
        setPage={setPage}
        total={total}
        city={city}
        data={workplanList ? workplanList : []}
        type={workplanSearchType}
        search={workplanSearchValue}
        setSearch={setSearch}
      />
    </div>
  );
}
export default React.memo(WorkplanList);

const WorkplanListTable = ({
  data,
  city,
  page,
  total,
  type,
  search,
  setSearch,
  workplanType,
}) => {
  const dispatch = useDispatch();
  console.log("data", data);
  const [openDialog, setOpenDialog] = React.useState(false);
  const { selectedWorkplan, ruleList } = useSelector(
    (state) => state.workplanReducer
  );
  const [active, setActive] = React.useState("all");


  const isOnline = (data) => !!data?.latitude;

  const filteredData = data;

  const handleClickWorkplan = (data) => {
    dispatch(
      setAllFilter({
        selectedWorkplan: data,
        resetWorkplan: data,
      })
    );

    setOpenDialog(data);
  };

  const handlePagination = (e, value) => {
    dispatch(onFetchWorkplanStart(city, page, 10, type));
  };

  const handleChangeType = (newType) => {
    dispatch(onFetchWorkplanStart(city, page, 10, newType));
    dispatch(setAllFilter({ workplanSearchType: newType }));
  };

  const handleSearch = (value) => {
    dispatch(setAllFilter({ workplanSearchValue: value }));

    dispatch(onFetchWorkplanStart(city, page, 10, type, value));
  };
  const getAssignedToDriver = (selectedWorkplan) => {
    return selectedWorkplan && selectedWorkplan.assigned_drivers
      ? selectedWorkplan.assigned_drivers
          .map((el) => {
            return `${el?.first_name} ${el?.last_name}`;
          })
          .join(", ")
      : "-";
    return "-";
  };
  const getAssignedToVehicle = (selectedWorkplan) => {
    return selectedWorkplan && selectedWorkplan.assigned_vehicles
      ? selectedWorkplan.assigned_vehicles
          .map((el) => {
            return `${el?.vehicle_name}`;
          })
          .join(", ")
      : "-";
    return "-";
  };

  const handleEditWorkplan = (workplan) => {
    dispatch(setWorkplanAllFilter({ FromInteractivePage: true }));
    navigate(`/previewWorkplan/${workplan?.id}`);
  };

  const navigate = useNavigate();

  return (
    <Box>
      <Detail
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        noBtn={true}
      />
      <Box display={"flex"} alignItems={"center"}>
        <Typography fontSize={"11px"} whiteSpace={"nowrap"}>
          {translate("Workplan List")}
        </Typography>
      
      </Box>
      <Box display={'flex'} m={"10px 0"}>
      <CustomBox onClick={()=>setActive('all')} active={active === 'all'}>
        <Typography fontSize={"14px"} fontWeight={"500"}>
          All Workplan (9)
        </Typography>
      </CustomBox>
      <CustomBox onClick={()=>setActive('my')} active={active === 'my'}>
        <Typography fontSize={"14px"} fontWeight={"500"}>
          My Workplan (9)
        </Typography>
      </CustomBox>
      <CustomBox onClick={()=>setActive('shared')} active={active === 'shared'}>
        <Typography fontSize={"14px"} fontWeight={"500"}>
          Shared Workplan (9)
        </Typography>
      </CustomBox>
      </Box>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-around"}
        pt={"13px"}
      >
        <TextField
          sx={{
            maxWidth: "160px",
            mr: "10px",
          }}
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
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
            },
          }}
        />
        <FormControlLabel
          sx={{ flexDirection: "column" }}
          control={
            <Radio
              sx={{
                "&, &.Mui-checked": {
                  color: (theme) => theme.palette.fade?.main,
                },
              }}
              size={"small"}
              checked={type === "All"}
              onChange={() => {
                handleChangeType("All");
              }}
            />
          }
          label={
            <Box>
              <Typography
                sx={{ color: "grey3.main", padding: "1px" }}
                fontSize={"13px"}
              >
                {translate("All")}
              </Typography>
            </Box>
          }
        />

        {workplanType.map((data) => (
          <FormGroup>
            <FormControlLabel
              sx={{ flexDirection: "column" }}
              control={
                <Radio
                  sx={{
                    "&, &.Mui-checked": {
                      color: data?.color,
                    },
                  }}
                  size={"small"}
                  checked={type === data?.value}
                  onChange={() => {
                    if (type === data?.value) {
                      handleChangeType("All");
                      return;
                    }
                    handleChangeType(data?.value);
                  }}
                />
              }
              label={
                <Box>
                  <Typography
                    sx={{ color: "grey3.main", padding: "1px" }}
                    fontSize={"13px"}
                  >
                    {translate(data?.label)}
                  </Typography>
                </Box>
              }
            />
          </FormGroup>
        ))}
      </Box>
      <Box maxHeight={"700px"} sx={{ overflowX: "auto", mt: "10px" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell  align={localStorage.getItem('language') === 'he' ? "right" : "left"} sortDirection={"asc"}>
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Workplan name")}
                </Typography>
              </TableCell>
              <TableCell align={localStorage.getItem('language') === 'he' ? "right" : "left"}>
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Assign To Driver")}
                </Typography>
              </TableCell>
              <TableCell align={localStorage.getItem('language') === 'he' ? "right" : "left"}>
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Assign To Vehicle")}
                </Typography>
              </TableCell>
              <TableCell align={localStorage.getItem('language') === 'he' ? "right" : "left"}>
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Results")}
                </Typography>
              </TableCell>
              <TableCell align={localStorage.getItem('language') === 'he' ? "right" : "left"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData &&
              filteredData?.map((data) => (
                <TableRow
                  selected={data?.id === selectedWorkplan?.id}
                  hover
                  onClick={(e) => {
                    e.stopPropagation();
                    if (selectedWorkplan?.id === data?.id) {
                      dispatch(
                        setWorkplanAllFilter({
                          selectedWorkplan: null,
                          selectedWorkplanCountainers: [],
                          plannedContainerCount:0
                        })
                      );
                    } else {
                      dispatch(onSelectCurrentWorkplan(data, false));
                    }
                  }}
                >
                  {console.log("filteredData", filteredData)}
                  <TableCell key={data?.sensor_id}>
                    <Box display={"flex"} alignItems={"center"} gap={"10px"}>
                      <img
                        src={
                          isOnline(data) ? onlineContainer : offlineContainer
                        }
                        alt="logo-img"
                      />
                      <Typography fontSize={"small"}>
                        {data?.name ?? ""}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{getAssignedToDriver(data) ?? "-"}</TableCell>
                  <TableCell>{getAssignedToVehicle(data) ?? "-"}</TableCell>
                  <TableCell>
                    {data?.percentage ?? "-"} {" %"}
                  </TableCell>
                  <TableCell>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditWorkplan(data);
                      }}
                    >
                      {translate('Edit')}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </Box>
      <Box
        display={"flex"}
        justifyContent={"center"}
        p={"20px 0"}
        margin={"0 auto"}
      >
        <Pagination
          onChange={handlePagination}
          size={"small"}
          count={Math.ceil(total / 10)}
          variant="outlined"
          color="primary"
        />
      </Box>
    </Box>
  );
};
