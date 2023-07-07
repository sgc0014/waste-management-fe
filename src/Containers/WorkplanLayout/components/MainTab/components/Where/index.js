import {
  Button,
  Typography as MuiTypography,
  Paper,
  styled,
  useMediaQuery,
} from "@mui/material";
import { Box } from "@mui/system";
import clsx from "clsx";
import React, { useState } from "react";
import { inWords } from "../../../../../../Helper";
import styles from "../../../../layout.module.css";
import Wrapper from "../workplan/Wrapper";
import DestinationFilter from "./components/DestinationFilter";
import { useDispatch, useSelector } from "react-redux";
import {
  assignWorkplanSave,
  executeWorkplanSave,
  resetWorkplanFilter,
  saveWorkplanSave,
  setWorkplanAllFilter,
} from "../../../../../../Redux/Action/workplanAction";
import SaveWorkplanModal from "../../../../../../Components/SaveWorkplan";
import FavoriteButton from "../../../../../../Components/FavoriteButton";
import Assign from "../../../../../../Components/Assign";
import Execute from "../../../../../../Components/Execute";
import { toast } from "react-toastify";
import {
  FavoriteBorder,
  FavoriteOutlined,
  NumbersSharp,
} from "@mui/icons-material";
import moment from "moment";
import { translate } from "@/helpers/common";

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "22.5px",
}));
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 500,
  lineHeight: "18px",
}));

const Typography2 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 500,
  lineHeight: "18px",
}));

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
function Where({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  handleReset,
  selectedCity,
  selectedZone,
  selectedVechile,
  setSelectedCity,
  setSelectedZone,
  setSelectedVechile,
  selectedLocation,
  setSelectedLocation,
  newWorkplanMode,
  setNewWorkplanMode,
  favoriteMode,
  setFavoriteMode,
}) {
  const dispatch = useDispatch();
  const { selectedWorkplan, is_active, drivers, assignedVechile, vehicles } =
    useSelector((state) => state.workplanReducer);
  const anchorRef = React.useRef(null);

  const handleSaveWorkplan = (type = "workplan") => {
    if (
      (is_active === "driver" && drivers && !!drivers.length) ||
      (is_active === "vehicle" && vehicles && !!vehicles.length)
    ) {
      dispatch(
        saveWorkplanSave(null, (data) => {
          console.log("selectedWorkplan", selectedWorkplan, drivers, vehicles);
          if (
            !selectedWorkplan &&
            is_active &&
            ((drivers && drivers.length) || (vehicles && vehicles.length))
          ) {
            dispatch(
              assignWorkplanSave(
                {
                  drivers: drivers && drivers.map((el) => el?.id),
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
          setNewWorkplanMode && setNewWorkplanMode(false);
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

  const deselectWorkplan = () => {
    const finalDayWeekMonth =
      selectedWorkplan?.day_week_month &&
      !!selectedWorkplan?.day_week_month.length
        ? (selectedWorkplan?.day_week_month).map((el) => {
            return el;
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
        containerGroup:
          (selectedWorkplan?.container_group_id
            ? selectedWorkplan?.container_group_id
                .split(",")
                .map((el) => Number(el))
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
        day_week_month: finalDayWeekMonth ?? ["Sunday"],
        containers_quote:
          (selectedWorkplan?.containers_quote
            ? Number(selectedWorkplan?.containers_quote)
            : 0) ?? 0,
        name: selectedWorkplan?.name,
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

  const matches = useMediaQuery("(min-width:1200px)");

  return (
    <div ref={anchorRef}>
      <Box>
        {!expand ? (
          <Box
            onClick={() => {
              toggleExpand();
              setTimeout(() => {
                setActiveTab("where");
              }, 200);
            }}
            position={"relative"}
            sx={{}}
            className={styles.box}
          >
            <Typography color="black">{translate("Where")}</Typography>
          </Box>
        ) : (
          <Box
            onClick={() => {
              setActiveTab("where");
            }}
            position={"relative"}
            className={clsx(styles.normalBox, {
              [styles.active]: activeTab === "where",
            })}
          >
            <Typography1 color="black">{translate("Destination")}</Typography1>
            {activeTab === "where" ? (
              <Typography2 color="black">
                {inWords(selectedCity.length)} ({selectedCity.length})
                {translate("City")}, {inWords(selectedZone.length)} (
                {selectedZone.length}) {translate("Zone")},{" "}
                {inWords(selectedLocation.length)} ({selectedLocation.length})
                {translate("Location")}
              </Typography2>
            ) : (
              <Typography1 color="black">
                {translate("Search Destination")}
              </Typography1>
            )}
          </Box>
        )}

        <Wrapper
          placement="bottom"
          transformOrigin="center center"
          expand={expand}
          activeTab={activeTab}
          anchorRef={anchorRef}
          activeValue={"where"}
        >
          <Box
            component={Paper}
            p={"22px 24px"}
            sx={{
              borderRadius: "13px",
              margin: "2.2rem auto 0 auto",
            }}
            boxShadow={"0px 4px 6px rgba(0, 0, 0, 0.08)"}
            maxWidth={
              selectedWorkplan || newWorkplanMode
                ? matches
                  ? "1300px"
                  : "100vw"
                : "577px"
            }
  
          >
            <DestinationFilter
              selectedCity={selectedCity}
              selectedZone={selectedZone}
              selectedVechile={selectedVechile}
              setSelectedCity={setSelectedCity}
              setSelectedZone={setSelectedZone}
              setSelectedVechile={setSelectedVechile}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              toggleExpand={toggleExpand}
              setActiveTab={setActiveTab}
              favoriteMode={favoriteMode}
              setFavoriteMode={setFavoriteMode}
              newWorkplanMode={newWorkplanMode}
              setNewWorkplanMode={setNewWorkplanMode}
            />
            {(selectedWorkplan || newWorkplanMode) && (
              <Box
                display={"flex"}
                gap={"10px"}
                alignItems={"center"}
                p={"10px 0"}
                justifyContent={"flex-end"}
              >
                <FavoriteButton
                  id={"cancel"}
                  onClick={deselectWorkplan}
                  variant={"outlined"}
                  color={"inherit"}
                >
                  <Typography1>{translate("Cancel")}</Typography1>
                </FavoriteButton>
                <Assign
                  saveWorkplan={newWorkplanMode}
                  previewScreen={newWorkplanMode}
                  hideBtn={newWorkplanMode}
                  customPopper={{ zIndex: 1300 }}
                />
                <SaveWorkplanModal
                  selectedWorkplan={selectedWorkplan}
                  handleSaveWorkplan={handleSaveWorkplan}
                  open={openFavModal}
                  setOpen={setOpenFavModal}
                />

                <FavoriteButton
                  sx={{}}
                  favoriteSelected={selectedWorkplan}
                  onClick={() => {
                    if (
                      (is_active === "driver" && drivers && !!drivers.length) ||
                      (is_active === "vehicle" && vehicles && !!vehicles.length)
                    ) {
                      setOpenFavModal(true);
                    } else {
                      toast.error(
                        is_active === "driver"
                          ? "Please choose atleast one driver/vehicle"
                          : "Please choose atleast one vehicle/driver"
                      );
                    }
                  }}
                  variant={"outlined"}
                  color={"inherit"}
                  startIcon={
                    selectedWorkplan ? (
                      <FavoriteOutlined
                        fontSize="small"
                        sx={{ fill: "#fff" }}
                      />
                    ) : (
                      <FavoriteBorder fontSize="small" sx={{ fill: "#fff" }} />
                    )
                  }
                >
                  <ActiveTypo isFavorite={selectedWorkplan}>
                    {translate("Save To My List")}
                  </ActiveTypo>
                </FavoriteButton>

                {<Execute />}
              </Box>
            )}
          </Box>
        </Wrapper>
      </Box>
    </div>
  );
}

export default React.memo(Where);
