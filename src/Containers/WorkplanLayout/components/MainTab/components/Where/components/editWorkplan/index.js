import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import {
  Box,
  Button,
  Grid,
  IconButton,
  Typography,
  styled,
  useMediaQuery,
} from "@mui/material";
import moment from "moment";
import momentTz from "moment-timezone";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  assignWorkplanSave,
  executeWorkplanSave,
  resetWorkplanFilter,
  saveWorkplanSave,
  setWorkplanAllFilter,
} from "../../../../../../../../Redux/Action/workplanAction";
import StarSvg from "../../../../../../../../assets/images/editWorkplan/user.svg";
import marker from "../../../../../../../../assets/images/editWorkplan/marker.svg";
import start from "../../../../../../../../assets/images/editWorkplan/start.svg";
import assign from "../../../../../../../../assets/images/editWorkplan/assign.svg";
import activeImg from "../../../../../../../../assets/images/editWorkplan/active.svg";
import user from "../../../../../../../../assets/images/editWorkplan/user.svg";
import lastExec from "../../../../../../../../assets/images/editWorkplan/lastExec.svg";
import nextExec from "../../../../../../../../assets/images/editWorkplan/nextExec.svg";
import reset from "../../../../../../../../assets/images/editWorkplan/reset.svg";
import CustomAccordion from "./components/CustomAccordion";

import { Add, Remove } from "@mui/icons-material";
import { toast } from "react-toastify";
import CalendarComponent from "../../../../../../../../Components/Calendar";
import CustomSelect from "../../../../../../../../Components/CustomSelect";
import SaveWorkplanModal from "../../../../../../../../Components/SaveWorkplan";
import { isEmpty } from "lodash";
import { getWorkplanType } from "@/Helper";
import { translate } from "@/helpers/common";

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
  fontSize: "12px",
  fontWeight: 400,
}));

function EditWorkplan({
  toggleExpand,
  setActiveTab,
  setNewWorkplanMode,
  setFavoriteMode,
}) {
  const {
    selectedWorkplan,
    start_date,
    name,
    workplanList,
    selectedCity,
    selectedZone,
    selectedLocation,
    selectedDumpingStation,
    is_active,
    drivers,
    driver,
    vehicles,
    vehicle,
    assignedVechile,
  } = useSelector((state) => state.workplanReducer);

  const [checked, setChecked] = useState("where");

  const dispatch = useDispatch();

  const [active, setActive] = useState();

  useEffect(() => {
    if (selectedWorkplan && name !== selectedWorkplan?.name) {
      const finalDayWeekMonth =
        selectedWorkplan?.day_week_month &&
        !!selectedWorkplan?.day_week_month.length
          ? selectedWorkplan?.day_week_month.map((el) => {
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
              ? selectedWorkplan?.container_group_id
                  .split(",")
                  .map((el) => Number(el))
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
          type:
            (selectedWorkplan?.is_container_group
              ? "containerGroup"
              : selectedWorkplan?.type ?? "container") ?? "container",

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
    if (selectedWorkplan) {
      dispatch(resetWorkplanFilter());
      dispatch(
        setWorkplanAllFilter({
          selectedWorkplan: null,
          showWorkplanRoute: false,
        })
      );
      setFavoriteMode(true);
      setNewWorkplanMode(false);
    } else {
      setFavoriteMode(true);
      setNewWorkplanMode(false);
    }

    setTimeout(() => {
      setActiveTab("where");
    }, 200);
  };

  const deselectWorkplan = () => {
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
        start_date:
          selectedWorkplan?.start_date ?? moment().format("YYYY-MM-DD"),
        start_time: {
          hours: selectedWorkplan.start_time?.split(":")[0] ?? "12",
          minutes: selectedWorkplan.start_time?.split(":")[1] ?? "00",
          type: selectedWorkplan.start_time_type ?? "am",
        },
        repeat: selectedWorkplan?.repeat ?? "daily",
        period: selectedWorkplan?.period ?? 3,
        day_week_month: selectedWorkplan?.day_week_month,
        selectedContainers:
          (selectedWorkplan?.container_id
            ? selectedWorkplan?.container_id.split(",")
            : []) ?? [],
        selectedVehicle:
          (selectedWorkplan?.selectedVehicle
            ? selectedWorkplan?.selectedVehicle.split(",")
            : []) ?? [],
        containers_quote:
          (selectedWorkplan?.containers_quote
            ? Number(selectedWorkplan?.containers_quote)
            : 0) ?? 0,
        type: selectedWorkplan?.is_container_group
          ? "containerGroup"
          : selectedWorkplan?.type ?? "truck",
        lifts_quote:
          (selectedWorkplan?.lifts_quote
            ? Number(selectedWorkplan?.lifts_quote)
            : 0) ?? 0,
        bins_quote:
          (selectedWorkplan?.bins_quote
            ? Number(selectedWorkplan?.bins_quote)
            : 0) ?? 0,
      })
    );
  };

  const handleSaveWorkplan = (type = "workplan") => {
    dispatch(
      saveWorkplanSave(null, (data) => {
        if (
          !selectedWorkplan &&
          is_active &&
          ((drivers && drivers.length) ||
            (assignedVechile && assignedVechile.length))
        ) {
          dispatch(
            assignWorkplanSave(
              {
                drivers: drivers.map((el) => el?.id),
                assignedVechile: vehicles,
                id: data?.id,
                driver:
                  drivers && !!drivers.length ? drivers[0]?.id : undefined,
                vechile:
                  vehicles && !!vehicles.length ? vehicles[0] : undefined,
              },
              is_active
            )
          );
        }

        toast.success(
          selectedWorkplan
            ? "Workplan updated successfully."
            : "Workplan created successfully."
        );
        setOpenFavModal(false);
      })
    );
  };
  const handleClickExecute = () => {
    dispatch(
      saveWorkplanSave(null, () => {
        dispatch(
          executeWorkplanSave(selectedWorkplan?.id, () => {
            toast.success("Workplan executed successfully");
          })
        );
      })
    );
  };

  const [editName, setEditName] = useState(false);
  const [openFavModal, setOpenFavModal] = React.useState(false);

  const RowData = ({ title, value, img }) => {
    return (
      <Box mb={"10px"} display={"flex"} alignItems="center" gap={"12px"}>
        <img src={img ?? StarSvg} alt={"logo"} />

        <Box display={"flex"} flexWrap={"wrap"} alignItems="center" gap={"4px"}>
          <Typography2 fontSize={"12px"}>{translate(title)}</Typography2>
          <Typography2 sx={{ fontWeight: 500 }}>{value ?? "-"}</Typography2>
        </Box>
      </Box>
    );
  };
  console.log("vehicles", vehicles);
  const getAssignedTo = () => {
    if (is_active === "driver") {
      return drivers
        ? drivers
            .map((el) => {
              return `${el?.first_name} ${el?.last_name}`;
            })
            .join(", ")
        : translate("Not Assigned currently");
    }
    return vehicles && vehicles.length
      ? vehicles
          .map((el) => {
            return `${el?.licence_plate ?? el}`;
          })
          .join(", ")
      : translate("Not Assigned currently");
  };
  const getActive = () => {
    if (is_active === "driver") {
      return driver && !!driver.length
        ? `${driver?.first_name} ${driver?.last_name}`
        : translate("No active driver/vehicle");
    }
    return vehicle && !!vehicle.length
      ? `${vehicle?.licence_plate}`
      : translate("No active driver/vehicle");
  };
  return (
    <>
      <Grid
        item
        xs={3}
        sx={{
          borderRight: "1px solid #EBEBEB",
          maxWidth: "298px",
        }}
      >
        <SaveWorkplanModal
          selectedWorkplan={selectedWorkplan}
          handleSaveWorkplan={handleSaveWorkplan}
          open={openFavModal}
          setOpen={setOpenFavModal}
        />

        <Box margin={"0 auto"}>
          <Box
            // mt={"48px"}
            cursor={"pointer"}
            display={"flex"}
            alignItems={"flex-start"}
          >
            <IconButton disableRipple onClick={quitEditMode}>
              <ArrowBackIosNewIcon sx={{ width: "16px" }} fontSize="small" />
            </IconButton>
            <>
              <Typography sx={{ fontSize: "24px" }}>
                {translate("Preview Workplan")}
                <Typography color="primary" sx={{ fontSize: "24px" }}>
                  {name ?? "Workplan"}
                </Typography>
              </Typography>
            </>
          </Box>
          {/* <Assign customPopper={{ zIndex: 1300 }} /> */}

          <Box textAlign={"left"} p={"10px"} mt={"1.8rem"}>
            <Box>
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
              {!!selectedDumpingStation.length && (
                <RowData
                  title={"Dumping Station"}
                  value={selectedDumpingStation.join(",")}
                  img={marker}
                />
              )}
              <RowData
                title={"Status"}
                img={nextExec}
                value={
                  selectedWorkplan?.status
                    ? getWorkplanType[selectedWorkplan?.status] ?? "open"
                    : "-"
                }
              />
              <RowData
                title={"Start Date"}
                img={start}
                value={
                  selectedWorkplan?.start_date ?? start_date
                    ? momentTz(selectedWorkplan?.start_date)
                        .tz("Israel")
                        .format("D MMM YYYY ")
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
                    ? momentTz(selectedWorkplan?.last_schedule_date)
                        .tz("Israel")
                        .format("D MMM YYYY LT")
                    : "-"
                }
              />
              {console.log(
                "Next Execution",
                moment(selectedWorkplan?.next_schedule_date).format(
                  "D MMM YYYY LT"
                ),
                selectedWorkplan?.next_schedule_date
              )}
              <RowData
                title={"Next Execution"}
                img={nextExec}
                value={
                  selectedWorkplan?.next_schedule_date
                    ? momentTz(selectedWorkplan?.next_schedule_date)
                        .tz("Israel")
                        .format("D MMM YYYY LT")
                    : "-"
                }
              />
            </Box>

            {/*
            <FavoriteButton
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
          {selectedWorkplan && (
            <Box textAlign={"left"} p={"10px"} mt={"1rem"} width={"254px"}>
              <Box
                sx={{
                  border: "1.4px solid lightgrey",
                  borderRadius: "5px",
                }}
                p={"1.2rem"}
              >
                <Typography
                  variant="h6"
                  fontSize={"small"}
                  color="initial"
                  style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.1)" }}
                  sx={{ fontSize: "16px" }}
                >
                  # Tip
                </Typography>
                <Typography
                  variant="body1"
                  color="initial"
                  fontSize={"16px"}
                  sx={{ margin: "1.5rem 0 2.5rem 0" }}
                >
                  Finish setting ? <br /> Compare the workplan
                </Typography>

                <Button
                  variant="contained"
                  color="info"
                  sx={{
                    borderRadius: "15px",
                    textTransform: "capitalize",
                    margin: "0 auto",
                    whiteSpace: "nowrap",
                  }}
                  onClick={() => {
                    setActiveTab("when");
                  }}
                >
                  {translate("Compare Now")}
                </Button>
              </Box>
            </Box>
          )}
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
          paddingRight: "15px",
        }}
      >
        <Box>
          <What />
        </Box>
      </Grid>
    </>
  );
}

export const Where = () => {
  const dispatch = useDispatch();
  const {
    selectedWorkplan,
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
      dispatch(
        setWorkplanAllFilter({
          selectedLocation: selectedData,
        })
      );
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
  const matches = useMediaQuery("(min-width:1300px)");

  return (
    <Box p={"10px"}>
      <Box>
        <CustomAccordion
          value={"where"}
          title={"Where"}
          date={
            selectedWorkplan
              ? `${translate("Last Modified at")} ${momentTz(
                  selectedWorkplan?.updated_at
                )
                  .tz("Israel")
                  .format("D MMM  LT")}`
              : ""
          }
        />
      </Box>
      <Box
        sx={{
          maxHeight: "50vh",
          overflow: "auto",

          padding: "15px",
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
    selectedWorkplan,
    selectedDate: { dateFrom, dateTo, name },
    isFlexible,
    start_date,
    start_time,
    repeat,
    period,
    day_week_month,
  } = useSelector((state) => state.workplanReducer);
  const matches = useMediaQuery("(min-width:1300px)");

  return (
    <Box p={"10px"}>
      <Box>
        <CustomAccordion
          value={"when"}
          title={"When"}
          date={
            selectedWorkplan
              ? `${translate("Last Modified at")} ${momentTz(
                  selectedWorkplan?.updated_at
                )
                  .tz("Israel")
                  .format("D MMM LT")}`
              : ""
          }
        />
      </Box>
      <Box
        mt={"20px"}
        sx={{
          maxHeight: "48vh",
          overflow: "auto",
          padding: "15px",
        }}
      >
        <Typography variant="subtitle2">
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
    selectedWorkplan,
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
    containerGroup,
    containerGroupOptions,
    containergroupResponse,
  } = useSelector((state) => state.workplanReducer);

  const handleClickCity = (selectedData, type = "city") => {
    if (type === "selectedVechile") {
      dispatch(
        setWorkplanAllFilter({
          selectedVechile: selectedData,
          bins_quote: selectedData.length,
        })
      );
    } else if (type === "containerGroup") {
      let finalGroupId = [
        ...containerGroup.map((el) => el?.value),
        ...selectedData,
      ];
      console.log("finalGroupId", finalGroupId, containerGroup, selectedData);
      const selectedContainerGroup = containergroupResponse.filter((el) =>
        finalGroupId.includes(el?.id)
      );

      let selectedContainers = [];

      selectedContainerGroup.forEach((data) => {
        selectedContainers = [...selectedContainers, ...data?.containers];
      });

      dispatch(
        setWorkplanAllFilter({
          containerGroup: finalGroupId.filter((n) => n),
          selectedContainers: selectedContainers.map(
            (data) => data?.container_id
          ),
          containers_quote: selectedContainers.map((data) => data?.container_id)
            .length,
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
    } else if (type === "containerGroup") {
      console.log("selectedData", selectedData, containerGroup);
      let finalGroupId = containerGroup.filter((el) => selectedData !== el);

      const selectedContainerGroup = containergroupResponse.filter((el) =>
        finalGroupId.includes(el?.id)
      );

      let selectedContainers = [];

      selectedContainerGroup.forEach((data) => {
        selectedContainers = [...selectedContainers, ...data?.containers];
      });

      dispatch(
        setWorkplanAllFilter({
          containerGroup: finalGroupId.filter((n) => n),
          selectedContainers: selectedContainers
            .map((data) => data?.container_id)
            .filter((n) => n),
          containers_quote: selectedContainers.map((data) => data?.container_id)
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

  const matches = useMediaQuery("(min-width:1300px)");

  return (
    <Box p={"10px"}>
      <Box>
        <CustomAccordion
          value={"what"}
          title={"What"}
          date={
            selectedWorkplan
              ? `${translate("Last Modified at")} ${momentTz(
                  selectedWorkplan?.updated_at
                )
                  .tz("Israel")
                  .format("D MMM LT")}`
              : ""
          }
        />
      </Box>

      <Box
        mt={"21px"}
        sx={{
          maxHeight: "50vh",
          overflow: "auto",
          padding: "15px",
        }}
      >
        <Typography variant="subtitle2">{translate("SOURCE")}</Typography>
        {type === "container" ? (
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
              hideSelectAll
            />
          </Box>
        ) : type === "containerGroup" ? (
          <Box>
            {console.log(
              "containerGroupOptions",
              containerGroupOptions,
              containerGroup,
              containerGroupOptions
                ? containerGroupOptions.filter((el) =>
                    containerGroup?.includes(el?.value)
                  )
                : []
            )}
            <CustomSelect
              singleSelectType
              title={"Containers Group"}
              typeSelected={[type]}
              typeOptions={typeOptions}
              nestedOptions
              nestedValue
              handleClickAddOption={(data) => handleClickAddOption(data)}
              selected={
                containerGroupOptions
                  ? containerGroupOptions.filter((el) =>
                      containerGroup?.includes(el?.value)
                    )
                  : []
              }
              options={containerGroupOptions}
              handleClickRemove={(head) =>
                handleClickRemoveCity(head, "containerGroup")
              }
              handleClickOption={(data) =>
                handleClickCity(data, "containerGroup")
              }
              hideSelectAll
            />
          </Box>
        ) : (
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
              hideSelectAll
            />
          </Box>
        )}

        <Box>
          <Typography variant="subtitle2">{translate("TARGET")}</Typography>
          {type === "container" || type === "containerGroup" ? (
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
                    <input
                      className={"custom-quote"}
                      type={"number"}
                      style={{
                        border: "none",
                        outline: "none",
                        fontSize: "13px",
                        width: "30px",
                      }}
                      id="setInput"
                      value={containers_quote === 0 ? null : containers_quote}
                      onChange={(e) => {
                        console.log(
                          "check",
                          e.target.value,
                          Number(e.target.value) <= containers.length &&
                            Number(e.target.value) <= selectedContainers.length
                        );
                        if (
                          Number(e.target.value) <= containers.length &&
                          Number(e.target.value) <= selectedContainers.length
                        ) {
                          dispatch(
                            setWorkplanAllFilter({
                              containers_quote: Number(e.target.value)
                                ? Number(e.target.value)
                                : 0,
                            })
                          );
                        } else {
                          dispatch(
                            setWorkplanAllFilter({
                              containers_quote: selectedContainers.length,
                            })
                          );
                        }
                      }}
                      placeholder="set"
                    />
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
          ) : (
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
                  <span>{translate("Bins")}:</span>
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
                    <input
                      className={"custom-quote"}
                      type={"number"}
                      style={{
                        border: "none",
                        outline: "none",
                        fontSize: "13px",
                        width: "30px",
                      }}
                      id="setInput"
                      value={bins_quote === 0 ? null : bins_quote}
                      onChange={(e) => {
                        console.log(
                          "check",
                          e.target.value,
                          Number(e.target.value) <= vechiles.length &&
                            Number(e.target.value) <= selectedVechile.length
                        );
                        if (
                          Number(e.target.value) <= vechiles.length &&
                          Number(e.target.value) <= selectedVechile.length
                        ) {
                          dispatch(
                            setWorkplanAllFilter({
                              bins_quote: Number(e.target.value)
                                ? Number(e.target.value)
                                : 0,
                            })
                          );
                        } else {
                          dispatch(
                            setWorkplanAllFilter({
                              bins_quote: selectedVechile.length,
                            })
                          );
                        }
                      }}
                      placeholder="set"
                    />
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
          )}
        </Box>
        <Box mt={"21px"}>
          <Box mb={"21px"}>
            <Typography variant="subtitle2">
              {translate("THRESHOLD")}
            </Typography>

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
                <span>{translate("Best Route:")}:</span>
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
