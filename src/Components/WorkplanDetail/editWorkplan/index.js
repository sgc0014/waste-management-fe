import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import {
  Box,
  Button,
  Grid,
  IconButton,
  Typography,
  styled,
} from "@mui/material";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  executeWorkplanSave,
  resetWorkplanFilter,
  saveWorkplanSave,
  setWorkplanAllFilter,
} from "../../../Redux/Action/workplanAction";
import StarSvg from "../../../assets/images/editWorkplan/user.svg";
import marker from "../../../assets/images/editWorkplan/marker.svg";
import start from "../../../assets/images/editWorkplan/start.svg";
import assign from "../../../assets/images/editWorkplan/assign.svg";
import activeImg from "../../../assets/images/editWorkplan/active.svg";
import user from "../../../assets/images/editWorkplan/user.svg";
import lastExec from "../../../assets/images/editWorkplan/lastExec.svg";
import nextExec from "../../../assets/images/editWorkplan/nextExec.svg";
import reset from "../../../assets/images/editWorkplan/reset.svg";
import CustomAccordion from "./components/CustomAccordion";

import {
  Add,
  FavoriteBorder,
  FavoriteOutlined,
  Remove,
} from "@mui/icons-material";
import { toast } from "react-toastify";
import CalendarComponent from "../../Calendar";
import CustomSelect from "../../CustomSelect";
import SaveWorkplanModal from "../../SaveWorkplan";
import { setAllFilter } from "../../../Redux/Action/mapAction";
import FavoriteButton from "../../FavoriteButton";
import Assign from "../../Assign";
import Execute from "../../Execute";
import { getWorkplanType } from "@/Helper";
import { translate } from "@/helpers/common";

const ActiveTypo = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isFavorite",
})(({ theme, isFavorite }) => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "24px",
  textTransform: "capitalize",
  color: isFavorite ? "white" : "black",
  "&:hover": {
    color: isFavorite ? "white" : "black",
  },
}));
const Typography1 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isFavorite",
})(({ theme, isFavorite }) => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "24px",
  textTransform: "capitalize",
  color: isFavorite ? "white" : "black",
  "&:hover": {
    color: isFavorite ? "white" : "black",
  },
}));
const Typography2 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isFavorite",
})(({ theme, isFavorite }) => ({
  fontSize: "14px",
  fontWeight: 400,
}));

function EditWorkplan({ onClose }) {
  const {
    start_date,
    name,
    workplanList,
    selectedCity,
    selectedZone,
    selectedLocation,
    is_active,
    drivers,
    vehicles,
  } = useSelector((state) => state.workplanReducer);
  const { selectedWorkplan } = useSelector((state) => state.mapReducer);

  const [checked, setChecked] = useState("where");

  const dispatch = useDispatch();

  const [active, setActive] = useState();

  useEffect(() => {
    if (selectedWorkplan) {
      console.log("selectedWorkplan", selectedWorkplan);
      const finalDayWeekMonth =
        selectedWorkplan?.day_week_month &&
        !!selectedWorkplan?.day_week_month.length
          ? JSON.parse(selectedWorkplan?.day_week_month).map((el) => {
              // "'Sunday'" => 'Sunday'
              return el.replace(/^'|'$/g, "");
            })
          : [];
      dispatch(
        setWorkplanAllFilter({
          selectedCity:
            (selectedWorkplan?.city_list
              ? selectedWorkplan?.city_list.split(",")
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
          repeat: selectedWorkplan?.repeat ?? translate("daily"),
          period: selectedWorkplan?.period ?? 3,
          day_week_month: finalDayWeekMonth ?? [],
          containers_quote:
            (selectedWorkplan?.containers_quote
              ? Number(selectedWorkplan?.containers_quote)
              : 0) ?? 0,
          name: selectedWorkplan?.name ?? "Workplan " + workplanList.length,
          type: selectedWorkplan?.type ?? "container",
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

  const quitEditMode = () => {
    dispatch(resetWorkplanFilter());
    dispatch(
      setWorkplanAllFilter({
        selectedWorkplan: null,
        showWorkplanRoute: null,
      })
    );
  };

  const deselectWorkplan = () => {
    console.log("selectedWorkplan", selectedWorkplan);
    const finalDayWeekMonth =
      selectedWorkplan?.day_week_month &&
      !!selectedWorkplan?.day_week_month.length
        ? JSON.parse(selectedWorkplan?.day_week_month).map((el) => {
            // "'Sunday'" => 'Sunday'
            return el.replace(/^'|'$/g, "");
          })
        : ["Sunday"];
    dispatch(
      setWorkplanAllFilter({
        selectedCity:
          (selectedWorkplan?.city_list
            ? selectedWorkplan?.city_list.split(",")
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
        repeat: selectedWorkplan?.repeat ?? translate("daily"),
        period: selectedWorkplan?.period ?? 3,
        day_week_month: finalDayWeekMonth ?? ["Sunday"],
        containers_quote:
          (selectedWorkplan?.containers_quote
            ? Number(selectedWorkplan?.containers_quote)
            : 0) ?? 0,
        name: selectedWorkplan?.name ?? "Workplan " + workplanList.length,
        type: selectedWorkplan?.type ?? "container",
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
  };

  const handleSaveWorkplan = (type = "workplan") => {
    if (
      (is_active === "driver" && drivers && !!drivers.length) ||
      (is_active === "vehicle" && vehicles && !!vehicles.length)
    ) {
      dispatch(
        saveWorkplanSave(selectedWorkplan, () => {
          toast.success(
            selectedWorkplan
              ? "Workplan updated successfully."
              : "Workplan created successfully."
          );
          setOpenFavModal(false);
        })
      );
    } else {
      toast.error(
        is_active === "driver"
          ? "Please choose atleast one driver/vehicle"
          : "Please choose atleast one vehicle/driver"
      );
    }
  };

  const [editName, setEditName] = useState(false);
  const [openFavModal, setOpenFavModal] = React.useState(false);

  const RowData = ({ title, value, img }) => {
    return (
      <Box mb={"10px"} display={"flex"} alignItems="center" gap={"12px"}>
        <img src={img ?? StarSvg} alt={"logo"} />

        <Box display={"flex"} flexWrap={"wrap"} alignItems="center" gap={"4px"}>
          <Typography2 fontSize={"14px"}>{translate(title)}</Typography2>
          <Typography2 sx={{ fontWeight: 500 }}>
            {translate(value) ?? "-"}
          </Typography2>
        </Box>
      </Box>
    );
  };

  const getAssignedTo = () => {
    if (selectedWorkplan?.is_active === "driver") {
      return selectedWorkplan && selectedWorkplan.drivers
        ? selectedWorkplan.drivers
            .map((el) => {
              return `${el?.first_name} ${el?.last_name}`;
            })
            .join(", ")
        : translate("Not Assigned currently");
    }
    return selectedWorkplan && selectedWorkplan.vehicles
      ? selectedWorkplan.vehicles
          .map((el) => {
            return `${el?.licence_plate}`;
          })
          .join(", ")
      : translate('Not Assigned currently');
  };
  const getActive = () => {
    if (selectedWorkplan?.is_active === "driver") {
      return selectedWorkplan && selectedWorkplan.driver
        ? `${selectedWorkplan.driver?.first_name} ${selectedWorkplan.driver?.last_name}`
        : translate("No active driver/vehicle");
    }
    return selectedWorkplan && selectedWorkplan.vehicle
      ? `${selectedWorkplan.vehicle?.licence_plate}`
      : translate("No active driver/vehicle");
  };
  return (
    <>
      <Grid
        item
        xs={3}
        sx={{
          borderRight: "1px solid #EBEBEB",
          paddingRight: "15px",
        }}
      >
        <SaveWorkplanModal
          selectedWorkplan={selectedWorkplan}
          handleSaveWorkplan={handleSaveWorkplan}
          open={openFavModal}
          setOpen={setOpenFavModal}
        />

        <Box maxWidth={"1140px"} margin={"0 auto"}>
          <Box
            mt={"48px"}
            cursor={"pointer"}
            display={"flex"}
            alignItems={"flex-start"}
          >
            <IconButton disableRipple onClick={onClose}>
              <ArrowBackIosNewIcon sx={{ width: "16px" }} fontSize="small" />
            </IconButton>
            <>
              <Typography fontSize={"24px"}>
                {translate("Workplan")}
                <Typography
                  component={"span"}
                  fontSize={"24px"}
                  color="primary"
                >
                  {name ?? translate("Workplan")}
                </Typography>
              </Typography>
            </>
          </Box>
          {/* <Assign customPopper={{ zIndex: 1300 }} /> */}

          <Box textAlign={"left"} p={"10px"}>
            <Box mb={"5px"}>
              <Typography fontSize={"14px"} color="grey">
                {translate("PREVIEW")}
              </Typography>
            </Box>
            <Box>
              <RowData
                title={"Status:"}
                img={nextExec}
                value={
                  selectedWorkplan?.status
                    ? getWorkplanType[selectedWorkplan?.status] ?? "open"
                    : "-"
                }
              />
              {!!selectedCity.length && (
                <RowData
                  title={"City"}
                  value={selectedCity.join(",")}
                  img={marker}
                />
              )}
              {!!selectedZone.length && (
                <RowData
                  title={"Zone"}
                  value={selectedZone.join(",")}
                  img={marker}
                />
              )}
              {!!selectedLocation.length && (
                <RowData
                  title={"Location"}
                  value={selectedLocation.join(",")}
                  img={marker}
                />
              )}

              <RowData
                title={"Start Date"}
                img={start}
                value={
                  selectedWorkplan?.start_date
                    ? moment(selectedWorkplan?.start_date).format("D MMM YYYY ")
                    : "-"
                }
              />
              <RowData
                title={"Assigned to"}
                value={getAssignedTo()}
                img={assign}
              />
              <RowData title={"Active"} value={getActive()} img={activeImg} />
              <RowData
                title={"Created By"}
                img={user}
                value={
                  selectedWorkplan?.created_by
                    ? `${selectedWorkplan?.created_by?.email ?? "-"}`
                    : "-"
                }
              />
              <RowData
                title={"Last Execution"}
                img={lastExec}
                value={
                  selectedWorkplan?.last_schedule_date
                    ? moment(selectedWorkplan?.last_schedule_date).format(
                        "D MMM YYYY "
                      )
                    : "-"
                }
              />
              <RowData
                title={"Next Execution"}
                img={nextExec}
                value={
                  selectedWorkplan?.next_schedule_date
                    ? moment(selectedWorkplan?.next_schedule_date).format(
                        "D MMM YYYY "
                      )
                    : "-"
                }
              />
            </Box>

            {/* <FavoriteButton
                  sx={{}}
                  favoriteSelected={selectedWorkplan}
                  onClick={() => setOpenFavModal(true)
                  }
                  variant={'outlined'} color={'inherit'} startIcon={
                    selectedWorkplan ? (
                      <FavoriteOutlined fontSize="small" sx={{ fill: "#fff" }} />
                    ) : (
                      <FavoriteBorder fontSize="small" sx={{ fill: "#fff" }} />
                    )

                  }>
                  <Typography1 isFavorite={selectedWorkplan}>
                    Save to My List
                  </Typography1>
                </FavoriteButton>


                <Execute /> */}
          </Box>
        </Box>
      </Grid>
      <Grid
        item
        xs={3}
        sx={{
          borderRight: "1px solid #EBEBEB",
          paddingRight: "15px",
        }}
      >
        <Box>
          <Where />
        </Box>
      </Grid>
      <Grid
        item
        xs={3}
        sx={{
          borderRight: "1px solid #EBEBEB",
          paddingRight: "15px",
        }}
      >
        <Box>
          <When />
        </Box>
      </Grid>
      <Grid
        item
        xs={3}
        sx={{
          borderRight: "1px solid #EBEBEB",
          paddingRight: "15px",
        }}
      >
        <Box>
          <What />
        </Box>
      </Grid>
      <Grid item xs={12}>
        {selectedWorkplan && (
          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            p={"10px 5px"}
            justifyContent={"flex-end"}
          >
            <FavoriteButton
              id={"cancel"}
              onClick={deselectWorkplan}
              variant={"outlined"}
              color={"inherit"}
            >
              <Typography1>Cancel</Typography1>
            </FavoriteButton>
            <Assign
              preSelectedWorkplan={selectedWorkplan}
              customPopper={{ zIndex: 1300 }}
            />
            <SaveWorkplanModal
              preSelectedWorkplan={selectedWorkplan}
              handleSaveWorkplan={handleSaveWorkplan}
              open={openFavModal}
              setOpen={setOpenFavModal}
            />

            <FavoriteButton
              sx={{}}
              favoriteSelected={selectedWorkplan}
              onClick={() => setOpenFavModal(true)}
              variant={"outlined"}
              color={"inherit"}
              startIcon={
                selectedWorkplan ? (
                  <FavoriteOutlined fontSize="small" sx={{ fill: "#fff" }} />
                ) : (
                  <FavoriteBorder fontSize="small" sx={{ fill: "#fff" }} />
                )
              }
            >
              <ActiveTypo isFavorite={selectedWorkplan}>
                {translate("Save To My List")}
              </ActiveTypo>
            </FavoriteButton>

            <Execute preSelectedWorkplan={selectedWorkplan} />
          </Box>
        )}
      </Grid>
    </>
  );
}

export const Where = () => {
  const dispatch = useDispatch();
  const {
    destinations,
    selectedCity,
    selectedZone,
    selectedLocation,
    zones,
    locations,
    containerAlarmsOptions,
    container_alarm,
    selectedDumpingStation,
    dumpingStations,
  } = useSelector((state) => state.workplanReducer);

  const { selectedWorkplan } = useSelector((state) => state.mapReducer);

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
      <Box>
        <CustomAccordion value={"where"} title={"Where"} />
      </Box>
      <Box
        sx={{
          maxHeight: "450px",
          overflow: "auto",
        }}
      >
        <Box mt={"21px"}>
          <CustomSelect
            title={"Cities"}
            selected={selectedCity}
            options={destinations}
            handleClickRemove={(head) => handleClickRemoveCity(head, "city")}
            handleClickOption={(data) => handleClickCity(data, "city")}
          />
        </Box>
        <Box mt={"21px"}>
          <CustomSelect
            title={"Zones"}
            selected={selectedZone}
            options={zones}
            handleClickRemove={(head) => handleClickRemoveCity(head, "zone")}
            handleClickOption={(data) => handleClickCity(data, "zone")}
          />
        </Box>
        <Box mt={"21px"}>
          <CustomSelect
            title={"Location"}
            selected={selectedLocation}
            options={locations}
            handleClickRemove={(head) =>
              handleClickRemoveCity(head, "location")
            }
            handleClickOption={(data) => handleClickCity(data, "location")}
          />
        </Box>
        <Box mt={"21px"}>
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
    </Box>
  );
};

export const When = () => {
  const {
    selectedDate: { dateFrom, dateTo, name },
    isFlexible,
    start_date,
    start_time,
    repeat,
    period,
    day_week_month,
  } = useSelector((state) => state.workplanReducer);
  return (
    <Box p={"20px"}>
      <Box>
        <CustomAccordion value={"when"} title={"When"} />
      </Box>

      <Box
        mt={"21px"}
        sx={{
          maxHeight: "450px",
          overflow: "auto",
        }}
      >
        <Typography variant="subtitle2">
          {" "}
          {translate("Working Period")}
        </Typography>
        <Box
          display={"flex"}
          alignItems={"center"}
          flexWrap={"wrap"}
          justifyContent={"space-between"}
          sx={{ border: (theme) => `1px solid ${theme.palette.grey9.main}` }}
          p={1}
          mb={"10px"}
          borderRadius={"7px"}
        >
          <Box>
            {translate("Every")} {period}{" "}
            {repeat === "daily"
              ? translate("Days")
              : repeat === "weekly"
              ? translate("Weeks")
              : translate("Months")}
          </Box>
          <Box>
            {start_time?.hours}:{start_time?.minutes}:{start_time?.type}
          </Box>
          <Box mt={"5px"} flexGrow={1}>
            <CalendarComponent />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export const What = () => {
  const dispatch = useDispatch();
  const {
    vechiles,
    selectedVechile,
    selectedContainers,
    containers,
    bins_quote,
    bestRoute,
    containers_quote,
    type,
    containerAlarmsOptions,
    container_alarm,
    typeOptions,
  } = useSelector((state) => state.workplanReducer);

  const { selectedWorkplan } = useSelector((state) => state.mapReducer);

  const handleClickCity = (selectedData, type = "city") => {
    if (type === "selectedVechile") {
      dispatch(
        setWorkplanAllFilter({
          selectedVechile: selectedData,
          bins_quote: selectedData.length,
        })
      );
    } else if (type === "selectedContainers") {
      dispatch(
        setWorkplanAllFilter({
          selectedContainers: selectedData,
          containers_quote: selectedData.length,
        })
      );
    } else if (type === "container_alarm") {
      dispatch(
        setWorkplanAllFilter({
          container_alarm: selectedData,
        })
      );
    }
  };
  const handleClickRemoveCity = (selectedData, type = "city") => {
    if (type === "selectedVechile") {
      dispatch(
        setWorkplanAllFilter({
          selectedVechile: selectedVechile.filter((el) => el !== selectedData),
          bins_quote: selectedVechile.filter((el) => el !== selectedData)
            .length,
        })
      );
    } else if (type === "selectedContainers") {
      dispatch(
        setWorkplanAllFilter({
          selectedContainers: selectedContainers.filter(
            (el) => el !== selectedData
          ),
          containers_quote: selectedContainers.filter(
            (el) => el !== selectedData
          ).length,
        })
      );
    } else if (type === "container_alarm") {
      console.log("selectedData", selectedData);
      dispatch(
        setWorkplanAllFilter({
          container_alarm: container_alarm.filter((el) => el !== selectedData),
        })
      );
    }
  };

  const handleClickAddOption = (value) => {
    dispatch(
      setWorkplanAllFilter({
        type: value && !!value.length ? value[0] : "container",
      })
    );
  };
  return (
    <Box p={"20px"}>
      <Box>
        <CustomAccordion value={"what"} title={"What"} />
      </Box>

      <Box
        mt={"21px"}
        sx={{
          maxHeight: "450px",
          overflow: "auto",
        }}
      >
        <Typography variant="subtitle2">{translate("SOURCE")}</Typography>
        {type !== "container" ? (
          <Box>
            <CustomSelect
              singleSelectType
              title={"Trucks"}
              typeSelected={[type]}
              typeOptions={typeOptions}
              handleClickAddOption={(data) => handleClickAddOption(data)}
              selected={selectedVechile}
              options={vechiles}
              handleClickRemove={(head) =>
                handleClickRemoveCity(head, "selectedVechile")
              }
              handleClickOption={(data) =>
                handleClickCity(data, "selectedVechile")
              }
            />
          </Box>
        ) : (
          <Box>
            <CustomSelect
              singleSelectType
              title={"Containers"}
              typeSelected={[type]}
              typeOptions={typeOptions}
              handleClickAddOption={(data) => handleClickAddOption(data)}
              selected={selectedContainers}
              options={containers}
              handleClickRemove={(head) =>
                handleClickRemoveCity(head, "selectedContainers")
              }
              handleClickOption={(data) =>
                handleClickCity(data, "selectedContainers")
              }
            />
          </Box>
        )}

        <Box mt={"21px"}>
          <Typography variant="subtitle2">{translate("QUANTITY")}</Typography>
          {type !== "container" ? (
            <Box mt={"21px"}>
              <Box
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-between"}
                sx={{
                  border: (theme) => `1px solid ${theme.palette.grey9.main}`,
                }}
                p={1}
                mb={"10px"}
                borderRadius={"7px"}
              >
                <Typography>
                  <span>Bins:</span>
                  <Typography
                    component={"span"}
                    variant="subtitle2"
                    fontWeight={"300"}
                  >
                    {" "}
                    {bins_quote}
                  </Typography>
                </Typography>
                <Box display={"flex"} alignItems={"center"} gap={"8px"}>
                  <Box display={"flex"} alignItems={"center"} gap={"4px"}>
                    <IconButton
                      disabled={bins_quote === vechiles.length}
                      onClick={() => {
                        dispatch(
                          setWorkplanAllFilter({
                            bins_quote: Number(bins_quote) + 1,
                          })
                        );
                      }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <Add />
                    </IconButton>
                    {bins_quote}
                    <IconButton
                      onClick={() => {
                        if (bins_quote > 0) {
                          dispatch(
                            setWorkplanAllFilter({
                              bins_quote: Number(bins_quote) - 1,
                            })
                          );
                        }
                      }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <Remove />
                    </IconButton>
                  </Box>
                  <img
                    src={reset}
                    alt="img"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      dispatch(
                        setWorkplanAllFilter({
                          bins_quote: Number(selectedWorkplan?.bins_quote),
                        })
                      );
                    }}
                  />
                </Box>
              </Box>
            </Box>
          ) : (
            <Box mt={"21px"}>
              {console.log(
                "containers_quote",
                containers_quote,
                containers.length
              )}
              <Box
                display={"flex"}
                alignItems={"center"}
                justifyContent={"space-between"}
                sx={{
                  border: (theme) => `1px solid ${theme.palette.grey9.main}`,
                }}
                p={1}
                mb={"10px"}
                borderRadius={"7px"}
              >
                <Typography>
                  <span>{translate("Container")}:</span>
                  <Typography
                    component={"span"}
                    variant="subtitle2"
                    fontWeight={"300"}
                  >
                    {" "}
                    {containers_quote}
                  </Typography>
                </Typography>
                <Box display={"flex"} alignItems={"center"} gap={"8px"}>
                  <Box display={"flex"} alignItems={"center"} gap={"4px"}>
                    <IconButton
                      disabled={
                        containers_quote === containers.length ||
                        selectedContainers.length === containers_quote
                      }
                      onClick={() => {
                        dispatch(
                          setWorkplanAllFilter({
                            containers_quote: Number(containers_quote) + 1,
                          })
                        );
                      }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <Add />
                    </IconButton>
                    {containers_quote}
                    <IconButton
                      onClick={() => {
                        if (containers_quote > 0) {
                          dispatch(
                            setWorkplanAllFilter({
                              containers_quote: Number(containers_quote) - 1,
                            })
                          );
                        }
                      }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <Remove />
                    </IconButton>
                  </Box>
                </Box>
                <img
                  src={reset}
                  alt="img"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    dispatch(
                      setWorkplanAllFilter({
                        containers_quote: Number(
                          selectedWorkplan?.containers_quote
                        ),
                      })
                    );
                  }}
                />
              </Box>
            </Box>
          )}
        </Box>
        <Box>
          <Box mt={"21px"}>
            <Typography variant="subtitle2">{translate('THRESHOLD')}</Typography>

            <CustomSelect
              nestedOptions
              title={"Collection Cause"}
              selected={container_alarm}
              options={containerAlarmsOptions}
              handleClickRemove={(head) =>
                handleClickRemoveCity(head, "container_alarm")
              }
              handleClickOption={(data) =>
                handleClickCity(data, "container_alarm")
              }
            />
          </Box>
        </Box>
        <Box mt={"21px"}>
          <Typography variant="subtitle2">{translate("LOGIC")}</Typography>
          <Box mt={"10px"}>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
              sx={{
                border: (theme) => `1px solid ${theme.palette.grey9.main}`,
              }}
              p={1}
              mb={"10px"}
              borderRadius={"7px"}
            >
              <Typography>
                <span>{translate("Best Route:")}</span>
                <Typography
                  component={"span"}
                  variant="subtitle2"
                  fontWeight={"300"}
                >
                  {" "}
                </Typography>
              </Typography>
              <Box display={"flex"} alignItems={"center"} gap={"8px"}>
                <Box display={"flex"} alignItems={"center"} gap={"4px"}>
                  <IconButton
                    onClick={() => {
                      dispatch(
                        setWorkplanAllFilter({
                          bestRoute: true,
                        })
                      );
                    }}
                    disabled={bestRoute}
                    sx={{
                      border: "1px solid #5E5E5E",
                      width: "32px",
                      height: "32px",
                    }}
                  >
                    <Add />
                  </IconButton>
                  <IconButton
                    onClick={() => {
                      dispatch(
                        setWorkplanAllFilter({
                          bestRoute: false,
                        })
                      );
                    }}
                    disabled={!bestRoute}
                    sx={{
                      border: "1px solid #5E5E5E",
                      width: "32px",
                      height: "32px",
                    }}
                  >
                    <Remove />
                  </IconButton>
                </Box>
                <img
                  src={reset}
                  alt="img"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    dispatch(
                      setWorkplanAllFilter({
                        bestRoute: selectedWorkplan?.best_route,
                      })
                    );
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default EditWorkplan;
