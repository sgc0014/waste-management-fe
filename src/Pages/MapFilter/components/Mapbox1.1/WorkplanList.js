import { Search } from "@mui/icons-material";
import {
  Box,
  Button,
  FormControlLabel,
  FormGroup,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import Pagination from "@mui/material/Pagination";
import Typography from "@mui/material/Typography";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import { StyledCheckbox } from "../../../../Components/StyledCheckbox";
import Detail from "../../../../Components/WorkplanDetail";
import {
  onFetchWorkplanStart,
  setAllFilter,
} from "../../../../Redux/Action/mapAction";
import offlineContainer from "../../../../assets/images/offlineContainer.svg";
import onlineContainer from "../../../../assets/images/onlineContainer.svg";
import FilterHeader from "./FilterHeader";
import { debounce } from "lodash";
import moment from "moment";
import CustomCheckbox from "@/Components/CustomCheckbox";
import FilterCalendar from "./FilterCalendar";
import { translate } from "@/helpers/common";
import { onSelectCurrentWorkplan, setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import { useNavigate } from "react-router-dom";

export default function WorkplanList({ setZoom }) {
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
    { value: "COMPLETED", label: translate("Inactive"), color: "#EF0C1A" }, //workplan ended
    { value: "INACTIVE", label: translate("Ended"), color: "#7239EA" }, //workplan not scheduled for today or not executed
  ];
  const [expanded, setExpanded] = React.useState(null);
  const [city, setCity] = React.useState(null);
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");

  return (
    <div>
      <Box p={"10px"} mb={"10px"}>
        <Typography fontSize={"14px"}>{translate("Workplan List")}</Typography>
      </Box>
      <FilterHeader setZoom={setZoom} />
      <Box
        p={"18px 0"}
        display={"flex"}
        alignItems={"center"}
        justifyContent={"flex-start"}
      >
        <FilterCalendar setZoom={setZoom} />
      </Box>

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
  console.log('data', data)
  const [openDialog, setOpenDialog] = React.useState(false);
  const {
    selectedWorkplan,
    ruleList
  } = useSelector((state) => state.workplanReducer);

  const isOnline = (data) => !!data?.latitude;

  const filteredData =
    data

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
    dispatch(onSelectCurrentWorkplan(workplan));
    dispatch(
      setWorkplanAllFilter({
        previewMode: true,
        workplanName: workplan?.name,
        selectedCity:
          (workplan?.cities ? workplan?.cities.map((el) => el?.name) : []) ??
          [],

        thresholdList: workplan?.thresholds?.map((el) => ({
          id: el?.id,
          name: el?.name,
          threshold_type: el?.threshold_type,
          thresholdValue: [0, el?.threshold_value],
          thresholdUnit: el?.threshold_unit,
          active: el?.active,
          work_plan: el?.work_plan,
          created_by: el?.created_by,
          since_last_pickup_repeat_type: el?.since_last_pickup_repeat_type,
          since_last_pickup_repeat: el?.since_last_pickup_repeat,
          rules: ruleList?.filter((each) =>
            el?.waste_categories?.includes(each?.id)
          ),
        })),

        selectedZone:
          (workplan?.zones ? workplan?.zones?.map((el) => el?.name) : []) ??
          [],
        selectedSite:
          (workplan?.sites ? workplan?.sites?.map((el) => el?.name) : []) ??
          [],
        selectedRegion:
          (workplan?.regions
            ? workplan?.regions?.map((el) => el?.name)
            : []) ?? [],
        containerGroup:
          (workplan?.container_group_id
            ? workplan?.container_group_id
            : []) ?? [],
        // selectedLocation:
        //   (workplan?.location
        //     ? workplan?.location.map((el) => el?.name)
        //     : []) ?? [],
        target: {
          collectedContainerNumber: [
            0,
            workplan?.collection_container_number ?? 80,
          ],
          workingHours: [0, workplan?.working_hour ?? 18],
        },
        totalContainers: workplan?.total_containers
          ? workplan?.total_containers
          : 0,
        lastExecutionDate: workplan?.last_schedule_date
          ? workplan?.last_schedule_date
          : null,
        selectedContainers:
          (workplan?.container_id ? workplan?.container_id : []) ?? [],
        selectedVehicle:
          (workplan?.selectedVehicle ? workplan?.selectedVehicle : []) ?? [],
        start_date:
          (workplan?.schedule_date
            ? workplan?.schedule_date.split("T")[0]
            : moment().format("YYYY-MM-DD")) ?? moment().format("YYYY-MM-DD"),
        end_date:
          (workplan?.end_date
            ? workplan?.end_date.split("T")[0]
            : moment().format("YYYY-MM-DD")) ?? moment().format("YYYY-MM-DD"),
        day_week_month:
          workplan?.repeat !== "MONTH"
            ? workplan?.week_days
            : [workplan?.week_days[0], { dateTo: workplan?.month_type_date }],

        start_time: {
          hours:
            (workplan.schedule_date
              ? workplan.schedule_date?.split("T")[1]?.split(":")[0]
              : "12") ?? "12",
          minutes:
            (workplan.schedule_date
              ? workplan.schedule_date?.split("T")[1]?.split(":")[1]
              : "00") ?? "00",
          type: workplan.start_time_type ?? "am",
        },
        repeat: workplan?.day_week_month ? workplan?.day_week_month : "DAY",
        period: workplan?.period ?? 3,

        type: workplan?.type ?? "container",

        activeDriver: workplan?.driver ?? null,
        vehicles:
          (workplan &&
            workplan?.assigned_vehicles &&
            workplan?.assigned_vehicles.map((el) => el?.vehicle_name)) ??
          null,
        driversData: workplan?.drivers,
        selectedDriver: workplan?.assigned_drivers
          ? workplan?.assigned_drivers?.map((el) => ({
            value: el?.id,
            name: `${el?.first_name} ${el?.last_name}`,
          }))
          : [],
        selectedVechile: workplan?.assigned_vehicles
          ? workplan?.assigned_vehicles?.map((el) => ({
            value: el?.id,
            name: el?.vehicle_name,
          }))
          : [],
      })
    );

  }

  const navigate = useNavigate();


  return (
    <Box>
      <Detail
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        noBtn={true}
      />
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-around"}
        pt={"30px"}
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
        <FormGroup>
          <FormControlLabel
            control={
              <CustomCheckbox
                checked={type === "All"}
                onChange={() => {
                  handleChangeType("All");
                }}
              />
            }
            label={
              <Typography sx={{ opacity: true ? 1 : "0.4", fontSize: "12px" }}>
                {translate("ALL")}
              </Typography>
            }
          />
        </FormGroup>

        {workplanType.map((data) => (
          <FormGroup>
            <FormControlLabel
              style={{ marginRight: "7px" }}
              control={
                <CustomCheckbox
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
                <Box display={"flex"} alignItems={"center"} gap={"2px"}>
                  <Typography
                    sx={{
                      opacity: true ? 1 : "0.4",
                      fontSize: "10px",
                      color: data?.color,
                    }}
                  >
                    {data?.label}
                  </Typography>
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: data?.color,
                    }}
                  ></div>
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
              <TableCell sortDirection={"asc"}>
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Workplan name")}
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Assign To Driver")}
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Assign To Vehicle")}
                </Typography>
              </TableCell>
              <TableCell align="left">
                <Typography fontSize={"12px"} sx={{ color: "#707070" }}>
                  {translate("Results")}
                </Typography>
              </TableCell>
              <TableCell align="left">

              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData &&
              filteredData?.map((data) => (
                <TableRow selected={data?.id === selectedWorkplan?.id} hover onClick={(e) => {
                  e.stopPropagation()
                  if (selectedWorkplan?.id === data?.id) {
                    dispatch(setWorkplanAllFilter({
                      selectedWorkplan: null,
                      selectedWorkplanCountainers: []
                    }))
                  } else {

                    dispatch(onSelectCurrentWorkplan(data, false));
                  }

                }}>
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
                  <TableCell>{data?.result ?? "-"}</TableCell>
                  <TableCell><Button onClick={(e) => {
                    e.stopPropagation()
                    navigate('/newWorkplan')
                    handleEditWorkplan(data)

                  }}>Edit</Button></TableCell>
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
