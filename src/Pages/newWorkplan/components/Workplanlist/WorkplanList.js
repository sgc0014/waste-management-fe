import {
  Box,
  FormControlLabel,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Pagination,
  PaginationItem,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled,
  Button,
} from "@mui/material";

import moment from "moment";
import { useDispatch, useSelector } from "react-redux";

import { getWorkplanType } from "@/Helper";
import { Check, Favorite, FavoriteBorder, MoreVert } from "@mui/icons-material";
import { useState } from "react";
import del from "@/assets/images/del.svg";
import exec from "@/assets/images/exec.svg";
import view from "@/assets/images/view.svg";
import {
  executeWorkplanSave,
  onSelectCurrentWorkplan,
  setWorkplanAllFilter,
  workplanDashboardDelete,
} from "@/Redux/Action/workplanAction";
import FilterAlt from "@mui/icons-material/FilterAlt";
import { translate } from "@/helpers/common";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import CustomDialog from "@/Components/CustomDialog";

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
  const { active, ...other } = props;
  return <Typography {...other} />;
})(({ theme, active }) => ({
  fontSize: "14px",
  textDecoration: "underline",
}));
const StyledTypo2 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: "14px",
}));
const StyledFormControlLabel = styled((props) => {
  const { ...other } = props;
  return <FormControlLabel {...other} />;
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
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

function WorkplanList({ handleChange }) {
  const {
    searchWorkplanList: workplanList,
    totalPage,
    page,
    selectedWorkplan,
    ruleList,
  } = useSelector((state) => state.workplanReducer);
  console.log("searchWorkplanList", workplanList);
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  const [headCells, setHeadCells] = useState([
    {
      id: "name",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Workplan Name"),
      visible: true,
      sortKey: "workplan_name",
    },

    {
      id: "customer",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Customer"),
      visible: true,
      sortKey: "customer",
    },

    {
      id: "city",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("City/Area"),
      visible: true,
      sortKey: "city_area",
    },
    {
      id: "last_executed",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Last Executed"),
      visible: true,
      sortKey: "last_executed",
    },
    {
      id: "status",
      numeric: false,
      disablePadding: true,
      sortable: true,
      label: translate("Status"),
      visible: true,
      sortKey: "status",
    },
  ]);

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
  const handleViewSelectWorkplan = (workplan, preview) => {
    console.log("preview", preview, workplan);
    dispatch(onSelectCurrentWorkplan(workplan, preview));
    if (preview) {
      dispatch(
        setWorkplanAllFilter({
          previewMode: preview,
          workplanName: workplan?.name,
          selectedCity:
            (workplan?.cities ? workplan?.cities.map((el) => el?.name) : []) ??
            [],

          thresholdList: workplan?.thresholds?.map((el) => ({
            name: el?.name,
            thresholdValue: el?.threshold_value,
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
          selectedZone: (workplan?.zones ? workplan?.zones : []) ?? [],
          selectedSite: (workplan?.sites ? workplan?.sites : []) ?? [],
          selectedRegion: (workplan?.regions ? workplan?.regions : []) ?? [],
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
            (workplan?.start_date
              ? workplan?.start_date.split("T")[0]
              : moment().format("YYYY-MM-DD")) ?? moment().format("YYYY-MM-DD"),
          start_time: {
            hours:
              (workplan.start_time
                ? workplan.start_time?.split("T")[1]?.split(":")[0]
                : "12") ?? "12",
            minutes:
              (workplan.start_time
                ? workplan.start_time?.split("T")[1]?.split(":")[1]
                : "00") ?? "00",
            type: workplan.start_time_type ?? "am",
          },
          repeat: workplan?.repeat ? workplan?.repeat[0] : "DAY" ?? "DAY",
          period: workplan?.period ?? 3,

          type: workplan?.type ?? "container",
          day_week_month: workplan?.week_days,

          activeDriver: workplan?.driver ?? null,
          vehicles:
            (workplan &&
              workplan?.assigned_vehicles &&
              workplan?.assigned_vehicles.map((el) => el?.vehicle_name)) ??
            null,
          driversData: workplan?.drivers,
          selectedDriver: workplan?.assigned_drivers
            ? workplan?.assigned_drivers?.map((el) => el?.id)
            : [],
          selectedVechile: workplan?.assigned_vehicles
            ? workplan?.assigned_vehicles?.map((el) => el?.id)
            : [],
        })
      );
    }

    // handlePieClose();
  };
  return (
    <Box sx={{ width: "100%", overflow: "hidden" }}>
      <div
        className="filter-box"
        style={{ display: "flex", marginRight: "1rem", marginTop: "0rem" }}
      >
        <Button
          type="button"
          className="btn btn-filter"
          onClick={handleClick}
          style={{ width: "64px", marginLeft: "auto" }}
        >
          <FilterAlt />
        </Button>
      </div>
      <Popover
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

          {headCells.map((head) => (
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
              {headCells
                ?.filter((el) => el.visible)
                .map((head) => (
                  <TableCell sortDirection={"asc"}>
                    <StyledTypo> {head?.label}</StyledTypo>
                  </TableCell>
                ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {workplanList &&
              workplanList.map((workplan, i) => (
                <TableRow
                  hover
                  role="checkbox"
                  tabIndex={-1}
                  key={workplan?.id}
                  onClick={() => {
                    handleViewSelectWorkplan(workplan, false);
                  }}
                >
                  {headCells
                    ?.filter((el) => el.visible)
                    .map((head) =>
                      head?.id === "name" ? (
                        <TableCell>
                          <Box
                            display="inline-flex"
                            alignItems={"center"}
                            gap={"5px"}
                          >
                            <StyledTypo1
                              color={
                                selectedWorkplan?.id === workplan?.id
                                  ? "success.main"
                                  : "primary"
                              }
                            >
                              {" "}
                              {workplan?.name}
                            </StyledTypo1>
                            {i % 2 === 0 ? (
                              <FavoriteBorder
                                color={
                                  selectedWorkplan?.id !== workplan?.id
                                    ? "primary"
                                    : "success"
                                }
                                sx={{ width: "13px", height: "12px" }}
                              />
                            ) : (
                              <Favorite
                                color={
                                  selectedWorkplan?.id !== workplan?.id
                                    ? "primary"
                                    : "success"
                                }
                                sx={{ width: "13px", height: "12px" }}
                              />
                            )}
                            {selectedWorkplan?.id === workplan?.id && (
                              <Check color="success" size="small" />
                            )}
                          </Box>
                          <Typography
                            sx={{
                              fontSize: "11px",
                              color: "rgba('#7E8299',0.6)",
                            }}
                          >
                            {translate("Created by")}{" "}
                            <span style={{ color: "#7E8299" }}>
                              {workplan?.created_by?.name ?? "-"}
                            </span>
                          </Typography>
                        </TableCell>
                      ) : head?.id === "customer" ? (
                        <TableCell>
                          <StyledTypo2>
                            {workplan?.customer && !!workplan?.customer.length
                              ? workplan?.customer
                                .map((el) => el?.customer?.customer_name)
                                .join(", ")
                              : "-"}
                          </StyledTypo2>
                        </TableCell>
                      ) : head?.id === "city" ? (
                        <TableCell>
                          <StyledTypo2>
                            {" "}
                            {workplan?.cities
                              ? workplan?.cities
                                .map((el) => el?.name)
                                .join(", ")
                              : "-"}
                          </StyledTypo2>
                        </TableCell>
                      ) : head?.id === "last_executed" ? (
                        <TableCell>
                          <StyledTypo2>
                            {workplan?.last_schedule_date
                              ? moment(workplan?.last_schedule_date).format(
                                "D MMM YYYY"
                              )
                              : "-"}
                          </StyledTypo2>
                        </TableCell>
                      ) : head?.id === "status" ? (
                        <TableCell>
                          <Status workplan={workplan} dispatch={dispatch} />
                        </TableCell>
                      ) : (
                        ""
                      )
                    )}
                </TableRow>
              ))}
            <TableRow hover role="checkbox" tabIndex={-1}>
              <TableCell>
                <StyledTypo1> {"Workplan 1"}</StyledTypo1>
                <Typography
                  sx={{ fontSize: "11px", color: "rgba('#7E8299',0.6)" }}
                >
                  {translate("Created by")}{" "}
                  <span style={{ color: "#7E8299" }}>Jonathan</span>
                </Typography>
              </TableCell>
              <TableCell>
                <StyledTypo2>Customer A</StyledTypo2>
              </TableCell>

              <TableCell>
                <StyledTypo2>City Name</StyledTypo2>
              </TableCell>
              <TableCell>
                <StyledTypo2>{moment().format("YYYY-MM-DD")}</StyledTypo2>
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
                  {translate("Completed")}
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
                    border: (theme) => `1px solid ${theme.palette.yellow.main}`,
                    borderRadius: "6px",
                    color: "yellow.main",
                    textAlign: "center",
                  }}
                >
                  {translate("Inactive")}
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
                    border: (theme) => `1px solid ${theme.palette.blue1.main}`,
                    borderRadius: "6px",
                    color: "blue1.main",
                    textAlign: "center",
                  }}
                ></Box>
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
            renderItem={(params) => <PaginationItem {...params} size="small" />}
            color="primary"
            count={totalPage}
          />
        </Box>
        {/* <Box display={'flex'} alignItems={'center'} gap={'10px'}>
      <Button variant={'contained'} color="inherit" endIcon={<DownloadIcon />} >Download</Button>
      <Button variant={'contained'} color="success" endIcon={<ShareIcon />} >Share</Button>
    </Box> */}
      </Box>
    </Box>
  );
}

export const Status = ({ workplan, dispatch }) => {
  const [pieGrEl, setAnchorpieGrEl] = useState(null);

  const { ruleList } = useSelector((state) => state.workplanReducer);
  const pieOpen = Boolean(pieGrEl);

  const handlePieClose = () => {
    setAnchorpieGrEl(null);
  };

  const [openExecute, setOpenExecute] = useState(false);

  const handleClickOpenExecute = (workplan) => {
    setOpenExecute(workplan);
  };

  const handleCloseExecuteModal = (value) => {
    setOpenExecute(false);
  };

  const handleConfirmExecute = () => {
    dispatch(executeWorkplanSave(workplan?.id));

    handleCloseExecuteModal();
  };

  const [openDelete, setOpenDelete] = useState(false);

  const handleClickOpenDelete = (workplan) => {
    setOpenDelete(workplan);
  };

  const handleCloseDeleteModal = (value) => {
    setOpenDelete(false);
  };

  const handleConfirmDelete = () => {
    dispatch(workplanDashboardDelete(workplan?.id));
    handleCloseExecuteModal();
  };

  const handleViewSelectWorkplan = (workplan, preview) => {
    console.log("preview", preview, workplan);
    dispatch(onSelectCurrentWorkplan(workplan, preview));
    if (preview) {
      dispatch(
        setWorkplanAllFilter({
          previewMode: preview,
          workplanName: workplan?.name,
          selectedCity:
            (workplan?.cities ? workplan?.cities.map((el) => el?.name) : []) ??
            [],

          thresholdList: workplan?.thresholds?.map((el) => ({
            name: el?.name,
            thresholdValue: el?.threshold_value,
            thresholdUnit: el?.threshold_unit,
            active: el?.active,
            work_plan: el?.work_plan,
            created_by: el?.created_by,
            since_last_pickup_repeat_type: el?.since_last_pickup_repeat_type,
            since_last_pickup_repeat: el?.since_last_pickup_repeat,
            rules: ruleList?.filter((each) =>
              el?.waste_categories?.includes(each?.id)
            ).map(data => (
              {
                ...data,
                containers: !!data?.containers.length ? data?.containers.map(el => ({ name: el?.name, value: el?.id })) : [],
                container_groups: !!data?.container_groups.length ? data?.container_groups.map(el => ({ name: el?.name, value: el?.id })) : [],
                container_regions: !!data?.container_regions.length ? data?.container_regions.map(el => ({ name: el?.name, value: el?.id })) : [],
                container_sites: !!data?.container_sites.length ? data?.container_sites.map(el => ({ name: el?.name, value: el?.id })) : [],
              }
            )),
          })),
          selectedZone: (workplan?.zones ? workplan?.zones : []) ?? [],
          selectedSite: (workplan?.sites ? workplan?.sites : []) ?? [],
          selectedRegion: (workplan?.regions ? workplan?.regions : []) ?? [],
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
            (workplan?.start_date
              ? workplan?.start_date.split("T")[0]
              : moment().format("YYYY-MM-DD")) ?? moment().format("YYYY-MM-DD"),
          start_time: {
            hours:
              (workplan.start_time
                ? workplan.start_time?.split("T")[1]?.split(":")[0]
                : "12") ?? "12",
            minutes:
              (workplan.start_time
                ? workplan.start_time?.split("T")[1]?.split(":")[1]
                : "00") ?? "00",
            type: workplan.start_time_type ?? "am",
          },
          repeat: workplan?.repeat ? workplan?.repeat[0] : "DAY" ?? "DAY",
          period: workplan?.period ?? 3,

          type: workplan?.type ?? "container",
          day_week_month: workplan?.week_days,

          activeDriver: workplan?.driver ?? null,
          vehicles:
            (workplan &&
              workplan?.assigned_vehicles &&
              workplan?.assigned_vehicles.map((el) => el?.vehicle_name)) ??
            null,
          driversData: workplan?.drivers,
          selectedDriver: workplan?.assigned_drivers
            ? workplan?.assigned_drivers?.map((el) => el?.id)
            : [],
          selectedVechile: workplan?.assigned_vehicles
            ? workplan?.assigned_vehicles?.map((el) => el?.id)
            : [],
        })
      );
    }

    handlePieClose();
  };

  return (
    <>
      <Box display={"inline-flex"} gap="5px">
        <CustomDialog
          onClose={handleCloseExecuteModal}
          open={openExecute}
          onConfirm={handleConfirmExecute}
          title={"Are you sure you want to execute the workplan?"}
        />
        {console.log("openDelete", openDelete)}
        <CustomDialog
          onClose={handleCloseDeleteModal}
          open={openDelete}
          onConfirm={handleConfirmDelete}
          title={"Are you sure you want to delete the workplan?"}
        />
        <Box
          p={"10px"}
          borderRadius={"20px"}
          sx={{
            border: (theme) => `1px solid ${theme.palette.success.main}`,
            borderRadius: "6px",
            color: "success.main",
            textAlign: "center",
          }}
          width={"95px"}
        >
          {workplan?.status ?? "INACTIVE"}
        </Box>
        <IconButton onClick={(event) => setAnchorpieGrEl(event.currentTarget)}>
          <MoreVert size="small" />
        </IconButton>
      </Box>

      <Popover
        open={pieOpen}
        anchorEl={pieGrEl}
        onClose={handlePieClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          style: {
            boxShadow: "0px 3px 6px 0px #00000029",
            borderRadius: "5px",
            width: "130px",
          },
        }}
      >
        <Box display={"flex"} flexDirection={"column"}>
          <Box
            display={"flex"}
            flexDirection={"column"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 10px"}
          >
            <Box
              sx={{ cursor: "pointer" }}
              onClick={() => {
                handleViewSelectWorkplan(workplan, false);
                handlePieClose();
              }}
              display="flex"
              width={"100%"}
              gap={"5px"}
              cursor="pointer"
              alignItems={"center"}
            >
              <img
                style={{ width: "18px", height: "12px" }}
                src={view}
                alt="view"
              />
              <Typography style={{ color: "#707070" }} fontSize="12px">
                View
              </Typography>
            </Box>
            <Box
              sx={{ cursor: "pointer" }}
              onClick={() => {
                handleViewSelectWorkplan(workplan, true);
              }}
              display="flex"
              width={"100%"}
              gap={"5px"}
              cursor="pointer"
              alignItems={"center"}
            >
              <img
                style={{ width: "18px", height: "12px" }}
                src={view}
                alt="view"
              />
              <Typography style={{ color: "#707070" }} fontSize="12px">
                Edit
              </Typography>
            </Box>
            <Box
              sx={{ cursor: "pointer" }}
              onClick={() => {
                handleClickOpenExecute(workplan);
              }}
              display="flex"
              width={"100%"}
              gap={"5px"}
              cursor="pointer"
              alignItems={"center"}
            >
              <img
                style={{ width: "18px", height: "12px" }}
                src={exec}
                alt="view"
              />
              <Typography style={{ color: "#707070" }} fontSize="12px">
                Execute
              </Typography>
            </Box>
            <Box
              sx={{ cursor: "pointer" }}
              onClick={() => {
                console.log("12134");
                handleClickOpenDelete(workplan);
              }}
              display="flex"
              width={"100%"}
              gap={"5px"}
              cursor="pointer"
              alignItems={"center"}
            >
              <img
                style={{ width: "18px", height: "12px" }}
                src={del}
                alt="view"
              />
              <Typography style={{ color: "#707070" }} fontSize="12px">
                Delete
              </Typography>
            </Box>
          </Box>
        </Box>
      </Popover>
    </>
  );
};

export default WorkplanList;
