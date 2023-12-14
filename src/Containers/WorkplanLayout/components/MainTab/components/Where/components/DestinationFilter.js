import { default as Close } from "@mui/icons-material/Close";
import {
  Autocomplete,
  Button,
  Card,
  Checkbox,
  ClickAwayListener,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  Typography as MuiTypography,
  Popper,
  TextField,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import { difference, isEmpty } from "lodash";
import moment from "moment";
import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import CustomDialog from "../../../../../../../Components/CustomDialog";
import CustomSelect from "../../../../../../../Components/CustomSelect";
import {
  assignWorkplanSave,
  onSelectWorkplan,
  resetWorkplanFilter,
  setWorkplanAllFilter,
  workplanDashboardDelete,
} from "../../../../../../../Redux/Action/workplanAction";
import successWork from "../../../../../../../assets/images/activeWork.svg";
import darkWork from "../../../../../../../assets/images/work.svg";
import EditWorkplan from "./editWorkplan";
import { translate } from "@/helpers/common";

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

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "22.5px",
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "36px",
}));
const Typography5 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "11px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: active ? theme.palette.success.main : "#B5B5C3",
}));

const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "18.75px",
}));
const Typo5 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "18.75px",
}));
function DestinationFilter({
  setSelectedCity,
  setSelectedZone,
  setSelectedVechile,
  setSelectedLocation,
  toggleExpand,
  setActiveTab,
  setFavoriteMode,
  favoriteMode,
  newWorkplanMode,
  setNewWorkplanMode,
}) {
  const dispatch = useDispatch();

  const [searchCity, setSearchCity] = useState("");
  const [searchZone, setSearchZone] = useState("");
  const [searchVechile, setSearchVechile] = useState("");

  const {
    destinations,
    zones,
    assignedVechile,
    locations,
    workplanList,
    selectedCity,
    selectedZone,
    selectedLocation,
    selectedWorkplan,
    editWorkplan,
  } = useSelector((state) => state.workplanReducer);

  const handleSelectAll = (name, value) => {
    if (name.toLowerCase().includes("city")) {
      setSelectedCity(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchCity.toLowerCase())
        )
      );
    } else if (name.toLowerCase().includes("zone")) {
      setSelectedZone(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchZone.toLowerCase())
        )
      );
    } else {
      setSelectedLocation(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchVechile.toLowerCase())
        )
      );
    }
  };

  useEffect(() => {
    if (!isEmpty(workplanList)) {
      setFavoriteMode(true);
    } else {
      setFavoriteMode(false);
      setNewWorkplanMode(true);
    }
  }, [workplanList]);

  useEffect(() => {
    if (selectedWorkplan) {
      const finalDayWeekMonth =
        selectedWorkplan?.day_week_month &&
          !!selectedWorkplan?.day_week_month.length
          ? (selectedWorkplan?.day_week_month).map((el) => {
            // "'Sunday'" => 'Sunday'
            return el;
          })
          : [];
      dispatch(
        setWorkplanAllFilter({
          selectedCity:
            (selectedWorkplan?.city_list
              ? selectedWorkplan?.city_list.split(",")
              : []) ?? [],
          containerGroup:
            (selectedWorkplan?.container_group_id
              ? selectedWorkplan?.container_group_id.split(",").map(el => Number(el))
              : []) ?? [],
          selectedZone:
            (selectedWorkplan?.zone_list
              ? selectedWorkplan?.zone_list.split(",")
              : []) ?? [],
          selectedLocation:
            (selectedWorkplan?.location_list
              ? selectedWorkplan?.location_list.split(",")
              : []) ?? [],
          selectedContainers:
            (selectedWorkplan?.container_id
              ? selectedWorkplan?.container_id.split(",")
              : []) ?? [],
          selectedVehicle:
            (selectedWorkplan?.selectedVehicle
              ? selectedWorkplan?.selectedVehicle.split(",")
              : []) ?? [],
          start_date:
            selectedWorkplan?.start_date.split("T")[0] ??
            moment().format("YYYY-MM-DD"),
          start_time: {
            hours:
              selectedWorkplan.start_time?.split("T")[1]?.split(":")[0] ?? "12",
            minutes:
              selectedWorkplan.start_time?.split("T")[1]?.split(":")[1] ?? "00",
            type: selectedWorkplan.start_time_type ?? "am",
          },
          repeat: selectedWorkplan?.repeat ?? "daily",
          period: selectedWorkplan?.period ?? 3,
          day_week_month: finalDayWeekMonth ?? [],
          containers_quote:
            (selectedWorkplan?.containers_quote
              ? Number(selectedWorkplan?.containers_quote)
              : 0) ?? 0,
          name: selectedWorkplan?.name ?? "Workplan " + workplanList.length,
          type: (selectedWorkplan?.is_container_group ? 'containerGroup' : (selectedWorkplan?.type ?? "container")) ?? "container",
          lifts_quote:
            (selectedWorkplan?.lifts_quote
              ? Number(selectedWorkplan?.lifts_quote)
              : 0) ?? 0,
          bins_quote:
            (selectedWorkplan?.bins_quote
              ? Number(selectedWorkplan?.bins_quote)
              : 0) ?? 0,
          disposal_city:
            (selectedWorkplan?.disposal_city
              ? selectedWorkplan?.disposal_city.split(",")
              : []) ?? [],
          disposal_vehicle:
            (selectedWorkplan?.disposal_vehicle
              ? selectedWorkplan?.disposal_vehicle.split(",")
              : []) ?? [],
          disposal_zone:
            (selectedWorkplan?.disposal_zone
              ? selectedWorkplan?.disposal_zone.split(",")
              : []) ?? [],
          driver: selectedWorkplan?.driver_id ?? null,
          activeDriver: selectedWorkplan?.driver ?? null,
          drivers: selectedWorkplan?.drivers ?? null,
          vehicles:
            (selectedWorkplan?.vehicles &&
              selectedWorkplan?.vehicles.map((el) => el?.licence_plate)) ??
            null,
          assignedVechile: selectedWorkplan?.vehicles ?? null,
          is_active: selectedWorkplan?.is_active ?? "driver",
          driversData: selectedWorkplan?.drivers,
          custom_full_alarm:
            selectedWorkplan?.custom_full_alarm &&
              selectedWorkplan?.custom_full_alarm
              ? Number(selectedWorkplan?.custom_full_alarm)
              : null,
          container_alarm:
            (selectedWorkplan?.container_alarm
              ? selectedWorkplan?.container_alarm.split(",").map((el) => {
                //" 'test' " ==> 'test'
                return el.replace(/^'|'$/g, "");
              })
              : ["FULL_ALARM"]) ?? "Offline",
        })
      );
    }
  }, [selectedWorkplan]);

  console.log("favoriteMode===>", favoriteMode, selectedWorkplan);
  return (
    <Grid container spacing={1} >
      {selectedWorkplan ? (
        <Fragment>
          <EditWorkplan
            setFavoriteMode={setFavoriteMode}
            setActiveTab={setActiveTab}
            setNewWorkplanMode={setNewWorkplanMode}
          />
        </Fragment>
      ) : newWorkplanMode ? (
        <>
          <EditWorkplan
            setFavoriteMode={setFavoriteMode}
            setActiveTab={setActiveTab}
            setNewWorkplanMode={setNewWorkplanMode}
          />
        </>
      ) : favoriteMode ? (
        <Fragment>
          <Grid
            item
            xs={newWorkplanMode || selectedWorkplan ? 6 : 12}
            sx={{
              borderRight: "1px solid #EBEBEB",
              paddingRight: "15px",
               
            }}
          >
            <FavoriteSection
              toggleExpand={toggleExpand}
              setActiveTab={setActiveTab}
            />
          </Grid>
        </Fragment>
      ) : (
        <Fragment>
          <Grid item xs={12}>
            <EditWorkplan
              setFavoriteMode={setFavoriteMode}
              setActiveTab={setActiveTab}
              setNewWorkplanMode={setNewWorkplanMode}
            />
          </Grid>
        </Fragment>
      )}
    </Grid>
  );
}
const FavoriteSection = ({ setActiveTab, toggleExpand }) => {
  const dispatch = useDispatch();
  const router = useLocation();
  const [personName, setPersonName] = React.useState([]);
  const {
    workplanList,
    selectedWorkplan,
    driverList,
    driver,
    vechiles,
    assignedVechile,
    editWorkplan,
  } = useSelector((state) => state.workplanReducer);

  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === "string" ? value.split(",") : value
    );
  };

  const filteredFavoriteList = workplanList;

  const handleDelete = (favorite) => {
    handleClickOpen(favorite?.id);
  };
  const selectFavorite = (favorite, type = "workplan") => {
    console.log("favorite", favorite, selectedWorkplan, type);

    if (selectedWorkplan && selectedWorkplan?.id === favorite?.id) {
      dispatch(onSelectWorkplan(null));

      dispatch(
        setWorkplanAllFilter({
          showWorkplanRoute: false,
          previewWorkplan: false,
          isCompareMode: false,
        })
      );
      dispatch(resetWorkplanFilter());
    } else {
      dispatch(onSelectWorkplan(favorite?.id, type));

      dispatch(
        setWorkplanAllFilter({
          showWorkplanRoute: true,
          previewWorkplan: false,
          isCompareMode: false,
        })
      );
    }
    // setActiveTab(null)
    // toggleExpand()
  };
  const editFavorite = (favorite) => {
    dispatch(
      setWorkplanAllFilter({
        showWorkplanRoute: false,
        editWorkplan: favorite,
        previewWorkplan: false,
        isCompareMode: false,
      })
    );
    setTimeout(() => {
      setActiveTab("where");
    }, 200);
  };
  const checkIfSelected = (favorite) => {
    return favorite?.id === selectedWorkplan?.id;
  };

  const [openDelete, setOpenDelete] = React.useState(false);

  const handleClickOpen = (id) => {
    setOpenDelete(id);
  };

  const handleClose = (value) => {
    setOpenDelete(false);
  };

  const handleConfirm = () => {
    dispatch(workplanDashboardDelete(openDelete));

    handleClose();
  };

  return (
    <Fragment>
      <FavoriteHeader workplanList={filteredFavoriteList} />
      <CustomDialog
        onClose={handleClose}
        open={openDelete}
        onConfirm={handleConfirm}
        title={translate("Are you sure you want to delete workplan?")}
      />
      <Box
        display="flex"
        flexDirection={"column"}
        gap={"24px"}
        sx={{
          height: "348px",
          overflow: "auto",
        }}
      >
        {filteredFavoriteList &&
          filteredFavoriteList.map((favorite) => (
            <WorkplanSection
              handleClickOpen={handleClickOpen}
              workplan={favorite}
              dispatch={dispatch}
              checkIfSelected={checkIfSelected}
              selectFavorite={selectFavorite}
              editFavorite={editFavorite}
              handleDelete={handleDelete}
              driverList={driverList}
              vechiles={vechiles}
            />
          ))}
      </Box>
    </Fragment>
  );
};
const WorkplanSection = ({
  workplan,
  dispatch,
  checkIfSelected,
  selectFavorite,
  handleDelete,
  driverList,
  vechiles,
  editFavorite,
  handleClickOpen,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [assigntype, setAssignType] = React.useState("driver");
  const [driver, setDriver] = React.useState([]);
  const [assignedVechile, setAssignedVechile] = React.useState([]);
  // const selectWorkplan = () => {
  //   dispatch(setWorkplanAllFilter({
  //     editWorkplan: selectedWorkplan
  //   }))
  // }
  useEffect(() => {
    if (workplan) {
      setDriver(workplan?.drivers);
      setAssignedVechile(workplan?.vehicles.map((el) => el?.licence_plate));
      setAssignType(workplan?.is_active ?? "driver");
    }
  }, [workplan]);
  console.log("driver", driver, workplan?.name);

  const handleClickAssign = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popper" : undefined;

  const handleSubmit = () => {
    setAnchorEl(null);
    const driverIds = driver && driver.map((el) => el?.id);
    const oldDriverIds =
      workplan?.drivers && workplan?.drivers.map((el) => el?.id);
    const newDriverIds = difference(oldDriverIds, driverIds);

    const newVechileIds = workplan?.vehicles
      ? difference(
        workplan?.vehicles.map((el) => el?.licence_plate),
        assignedVechile
      )
      : [];

    if (
      (assigntype === "driver" && !!driver.length) ||
      (assigntype === "vehicle" && !!assignedVechile.length)
    ) {
      dispatch(
        assignWorkplanSave(
          {
            drivers: driver && driver.map((el) => el?.id),
            assignedVechile: assignedVechile,
            id: workplan?.id,
            driver: driver && !!driver.length ? driver[0]?.id : undefined,
            vechile:
              assignedVechile && !!assignedVechile.length
                ? assignedVechile[0]
                : undefined,
            removeDriverIds: newDriverIds,
            removeVechileIds: newVechileIds,
          },
          assigntype,
          () => {
            setAnchorEl(null);
            toast.success("Workplan assigned successfully.");
          }
        )
      );
    } else {
      toast.error(
        assigntype === "driver"
          ? "Please choose atleast one driver/vehicle"
          : "Please choose atleast one vehicle/driver"
      );
    }
  };

  const clickAwayHandler = (e) => {
    if (
      e &&
      ((e?.target &&
        e?.target?.parentElement &&
        e?.target?.parentElement?.id &&
        e?.target?.parentElement?.id === "assign") ||
        (e && e?.target && e?.target?.id && e.target.id === "assign"))
    ) {
      return;
    }
    setAnchorEl(null);
  };
  return (
    <Box
      display="flex"
      alignItems={"center"}
      justifyContent={"space-between"}
      key={workplan?.id}
    >
      <Box display="flex" alignItems={"center"} gap={"12px"}>
        <Box
          display="flex"
          justifyContent={"center"}
          alignItems="center"
          width="48px"
          borderRadius={"12px"}
          height="48px"
          bgcolor="#F8F8F8"
          sx={{
            border: "1px solid",
            borderColor: checkIfSelected(workplan)
              ? "success.main"
              : "grey.main",
            cursor: "pointer",
          }}
          onClick={() => selectFavorite(workplan)}
        >
          <img
            src={checkIfSelected(workplan) ? successWork : darkWork}
            sx={{
              color: checkIfSelected(workplan) ? "success.main" : "black",
              width: "90px",
              height: "40px",
            }}
            alt="favImg"
          />
        </Box>
        <Box display={"flex"} alignItems={"start"} gap={"16px"}>
          <Box display={"flex"} flexDirection={"column"}>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box
                onClick={() => selectFavorite(workplan)}
                sx={{ cursor: "pointer" }}
              >
                <Typography4
                  color={checkIfSelected(workplan) ? "success.main" : "black"}
                >
                  {workplan?.name ?? "Workplan"}{" "}
                </Typography4>
              </Box>
            </Box>
            <Typography4
              sx={{ fontSize: "12px", fontWeight: "500" }}
              color={"grey1.main"}
            >
              Vehicle 134 . Last Update 45mins
            </Typography4>
          </Box>
          <IconButton
            sx={{ padding: 0 }}
            onClick={() => handleDelete(workplan)}
          >
            <Close
              fontSize="small"
              sx={{
                fill: "black",
                width: "14px",
                height: "14px",
                position: "relative",
              }}
            />
          </IconButton>
        </Box>
      </Box>
      {/* {checkIfSelected(workplan) && <Button
        id={'assign'}
        onClick={handleClickAssign} variant="outlined" color='info' sx={{ borderRadius: '6px', minWidth: '150px', justifyContent: 'space-between' }} endIcon={<KeyboardArrowDown />} startIcon={<img src={clockSvg} alt={'clock'} />}>
        Vehicle
      </Button>} */}
      <ClickAwayListener onClickAway={clickAwayHandler}>
        <Popper
          sx={{ zIndex: 1300, boxShadow: "none" }}
          id={id}
          open={open}
          placement="bottom-start"
          anchorEl={anchorEl}
        >
          <Card sx={{ boxShadow: "0px 0px 6px rgba(82, 63, 105, 0.15)" }}>
            <Box
              p={"10px"}
              borderRadius={"6px"}
              display={"flex"}
              flexDirection={"column"}
              justifyItems={"center"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <FormControlLabel
                checked={assigntype === "vehicle"}
                onChange={(e, checked) => {
                  if (checked) {
                    setAssignType("vehicle");
                  } else {
                    setAssignType("driver");
                  }
                }}
                style={{
                  width: "100%",
                  justifyContent: "space-between",
                  flexDirection: "row-reverse",
                  margin: 0,
                }}
                required
                control={<Checkbox size="small" color={"success"} />}
                label={<Typo5 fontSize={"small"}>Vehicle</Typo5>}
              />
              <FormControlLabel
                onChange={(e, checked) => {
                  if (checked) {
                    setAssignType("driver");
                  } else {
                    setAssignType("vehicle");
                  }
                }}
                checked={assigntype === "driver"}
                style={{
                  width: "100%",
                  justifyContent: "space-between",
                  flexDirection: "row-reverse",
                  margin: 0,
                }}
                required
                control={<Checkbox size="small" color={"success"} />}
                label={<Typo5 fontSize={"small"}>Driver</Typo5>}
              />

              {assigntype === "driver" ? (
                <FormControl sx={{ m: 1, background: "none" }}>
                  <Autocomplete
                    id="google-map-demo"
                    sx={{ width: 200 }}
                    getOptionLabel={(option) =>
                      typeof option === "string"
                        ? option
                        : option?.first_name + " " + option?.last_name
                    }
                    options={driverList}
                    autoComplete
                    includeInputInList
                    value={driver ?? []}
                    noOptionsText="No driver"
                    multiple
                    onChange={(event, newValue) => {
                      console.log(newValue);
                      setDriver(newValue ? newValue : []);
                    }}
                    renderInput={(params) => {
                      params.InputLabelProps["disableUnderline"] = true;
                      params.InputLabelProps["padding"] = "2px 4px 4px 4px";

                      return (
                        <TextField
                          {...params}
                          style={{
                            borderBottom: "none",
                            background: "none",
                            fontSize: "12px",
                          }}
                          variant={"outlined"}
                          color={"info"}
                          placeholder={"Driver"}
                          size="small"
                          sx={{ background: "none", fontSize: "12px" }}
                          fullWidth
                        />
                      );
                    }}
                  />

                </FormControl>
              ) : (
                <FormControl sx={{ m: 1, background: "none" }}>
                  <Autocomplete
                    id="google-map-demo"
                    sx={{ width: 200 }}
                    options={vechiles}
                    autoComplete
                    includeInputInList
                    value={assignedVechile ?? []}
                    noOptionsText="No Vechile"
                    multiple
                    onChange={(event, newValue) => {
                      setAssignedVechile(newValue);
                    }}
                    renderInput={(params) => {
                      params.InputLabelProps["disableUnderline"] = true;
                      params.InputLabelProps["padding"] = "2px 4px 4px 4px";

                      return (
                        <TextField
                          {...params}
                          style={{
                            borderBottom: "none",
                            background: "none",
                            fontSize: "12px",
                          }}
                          variant={"outlined"}
                          color={"info"}
                          placeholder={"Vehicle"}
                          size="small"
                          sx={{ background: "none", fontSize: "12px" }}
                          fullWidth
                        />
                      );
                    }}
                  />
                </FormControl>
              )}
              <Box textAlign={"start"} pt={"10px"}>
                <Button
                  onClick={handleSubmit}
                  color={"info"}
                  variant={"contained"}
                >
                  <Typography fontSize={"small"} textTransform={"capitalize"}>
                    Assign
                  </Typography>{" "}
                </Button>
              </Box>
            </Box>
          </Card>
        </Popper>
      </ClickAwayListener>
    </Box>
  );
};

const FavoriteHeader = ({ workplanList }) => {
  return (
    <Box
      display={"flex"}
      alignItems="center"
      width={"100%"}
      pb={"20px"}
      gap={"21px"}
    >
      <Typography3>
        {" "}
        {translate("My List")}{" "}
        {workplanList && !!workplanList.length
          ? `(${workplanList.length})`
          : ""}
      </Typography3>
    </Box>
  );
};

export const WhereSection = () => {
  const dispatch = useDispatch();
  const {
    selectedWorkplan,
    destinations,
    selectedCity,
    selectedZone,
    selectedLocation,
    zones,
    locations,
    selectedDumpingStation,
    dumpingStations,
  } = useSelector((state) => state.workplanReducer);

  const handleClickCity = (selectedData, type = "city") => {
    if (type === "city") {
      dispatch(
        setWorkplanAllFilter({
          selectedCity: selectedData,
        })
      );
    } else if (type === "zone") {
      dispatch(
        setWorkplanAllFilter({
          selectedZone: selectedData,
        })
      );
    } else if (type === "dumping_station") {
      dispatch(
        setWorkplanAllFilter({
          selectedDumpingStation: selectedData,
        })
      );
    } else {
      {
        dispatch(
          setWorkplanAllFilter({
            selectedLocation: selectedData,
          })
        );
      }
    }
  };
  const handleClickRemoveCity = (selectedData, type = "city") => {
    if (type === "city") {
      dispatch(
        setWorkplanAllFilter({
          selectedCity: selectedCity.filter((el) => el !== selectedData),
        })
      );
    } else if (type === "zone") {
      dispatch(
        setWorkplanAllFilter({
          selectedZone: selectedZone.filter((el) => el !== selectedData),
        })
      );
    } else if (type === "dumping_station") {
      dispatch(
        setWorkplanAllFilter({
          selectedDumpingStation: selectedDumpingStation.filter(
            (el) => el !== selectedData
          ),
        })
      );
    } else {
      dispatch(
        setWorkplanAllFilter({
          selectedLocation: selectedZone.filter(
            (el) => el !== selectedLocation
          ),
        })
      );
    }
  };
  return (
    <Box p={"20px"}>
      <Box mt={"10px"}>
        <Box display={"flex"} alignItems={"center"} gap={"14px"}>
          <CustomSelect
            limit={8}
            title={"Cities"}
            selected={selectedCity}
            options={destinations}
            handleClickRemove={(head) => handleClickRemoveCity(head, "city")}
            handleClickOption={(data) => handleClickCity(data, "city")}
          />
        </Box>
      </Box>
      <Box mt={"10px"}>
        <Box display={"flex"} alignItems={"center"} gap={"14px"}>
          <CustomSelect
            limit={8}
            title={"Zone"}
            selected={selectedZone}
            options={zones}
            handleClickRemove={(head) => handleClickRemoveCity(head, "zone")}
            handleClickOption={(data) => handleClickCity(data, "zone")}
          />
        </Box>
      </Box>

      <Box mt={"10px"}>
        <Box display={"flex"} alignItems={"center"} gap={"14px"}>
          <CustomSelect
            limit={8}
            title={"Location"}
            selected={selectedLocation}
            options={locations}
            handleClickRemove={(head) =>
              handleClickRemoveCity(head, "location")
            }
            handleClickOption={(data) => handleClickCity(data, "location")}
          />
        </Box>
        {/* {!isEmpty(selectedLocation) && selectedLocation.split(',').map(name => (
          <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            {name}
          </Box>
        )

        )} */}
      </Box>
      <Box mt={"10px"}>
        <Box display={"flex"} alignItems={"center"} gap={"14px"}>
          <CustomSelect
            limit={8}
            title={"Dumping Station"}
            selected={selectedDumpingStation}
            options={dumpingStations}
            handleClickRemove={(head) =>
              handleClickRemoveCity(head, "dumping_station")
            }
            handleClickOption={(data) =>
              handleClickCity(data, "dumping_station")
            }
          />
        </Box>
      </Box>
    </Box>
  );
};

export default DestinationFilter;
