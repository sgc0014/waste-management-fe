import {
  Box,
  Button,
  Card,
  IconButton,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import React from "react";
import calSvg from "../../../../assets/images/cal.svg";
import CustomAccordion from "./components/CustomAccordion";
import { useDispatch, useSelector } from "react-redux";
import { isEmpty } from "lodash";
import moment from "moment";
import CustomSelect from "../../../../Components/CustomSelect";
import SaveWorkplanModal from "../../../../Components/SaveWorkplan";
import StarSvg from "../../../../assets/images/star.svg";

import {
  assignWorkplanSave,
  executeWorkplanSave,
  onSelectWorkplan,
  resetWorkplanFilter,
  saveWorkplanSave,
  setWorkplanAllFilter,
} from "../../../../Redux/Action/workplanAction";
import CalendarComponent from "./components/Calendar";
import {
  Check,
  Close,
  FavoriteBorder,
  FavoriteOutlined,
  Remove,
} from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";
import FavoriteButton from "./components/FavoriteButton";
import Assign from "../../../../Components/Assign";
import { toast } from "react-toastify";
import Execute from "../../../../Components/Execute";
import { translate } from "@/helpers/common";

function Preview() {
  const { start_date } = useSelector((state) => state.workplanReducer);

  return (
    <Box component={Card} maxWidth={"1140px"} margin={"0 auto"}>
      <Box textAlign={"left"} p={"10px"}>
        <Box>
          <Typography fontSize={"large"}>Preview Workplan</Typography>

          <Typography>
            <span>
              <img src={calSvg} alt={"cal"} />
            </span>
            {moment(start_date).format("DD MMM, YYYY")}{" "}
          </Typography>
          <Box pt={"20px"}>
            <CustomAccordion defaultValue={true} title={translate("Where")}>
              <Where />
            </CustomAccordion>

            <CustomAccordion defaultValue={true} title={translate("When")}>
              <When />
            </CustomAccordion>

            <CustomAccordion
              defaultValue={true}
              title={translate("What")}
              isLast={true}
            >
              <What />
            </CustomAccordion>
          </Box>
        </Box>
      </Box>
    </Box>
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
  return (
    <Box p={"20px"}>
      <Box mt={"10px"}>
        <Typography variant="subtitle2">{translate("Working Period")}</Typography>
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          sx={{ border: (theme) => `1px solid ${theme.palette.grey9.main}` }}
          p={1}
          mb={"10px"}
          borderRadius={"7px"}
        >
          <Box>
            Every {period}{" "}
            {repeat === "daily"
              ? translate("Days")
              : repeat === "weekly"
              ? translate("Weeks")
              : translate("Months")}
          </Box>
          <Box>
            <CalendarComponent />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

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

export const What = () => {
  const dispatch = useDispatch();
  const {
    selectedWorkplan,
    selectedVechile,
    selectedContainers,
    vechiles,
    containers,
    type,
    containers_quote,
    bins_quote,
    bestRoute,
    lifts_quote,
    container_alarm,
    containerAlarmsOptions,
    is_active,
    assignedVechile,
    drivers,
    vehicles,
  } = useSelector((state) => state.workplanReducer);

  const [openFavModal, setOpenFavModal] = React.useState(false);

  const handleClickCity = (selectedData, type = "city") => {
    if (type === "selectedVechile") {
      dispatch(
        setWorkplanAllFilter({
          selectedVechile: selectedData,
          bins_quote: selectedData.length,
          lifts_quote: selectedData.length,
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
          lifts_quote: selectedVechile.filter((el) => el !== selectedData)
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
      dispatch(
        setWorkplanAllFilter({
          container_alarm: container_alarm.filter((el) => el !== selectedData),
        })
      );
    }
  };

  const handleSaveWorkplan = (type = "workplan") => {
    dispatch(
      saveWorkplanSave(null, (data) => {
        if (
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
      })
    );
  };

  const handleReset = () => {
    dispatch(resetWorkplanFilter());
    dispatch(
      setWorkplanAllFilter({
        previewWorkplan: false,
      })
    );
  };

  return (
    <Box p={"20px"}>
      <SaveWorkplanModal
        handleSaveWorkplan={handleSaveWorkplan}
        open={openFavModal}
        setOpen={setOpenFavModal}
      />

      <Box>
        <Typography variant="subtitle2">{translate("Source")}</Typography>

        {type !== "container" ? (
          <Box mt={"10px"}>
            <CustomSelect
              title={"Trucks"}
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
          <Box mt={"10px"}>
            <CustomSelect
              title={"Containers"}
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
      </Box>
      <Box>
        <Typography variant="subtitle2">{translate("Target")}</Typography>
        {console.log("type==>", type)}
        {type === "container" ? (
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
                    <AddIcon />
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
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => {
                    dispatch(
                      setWorkplanAllFilter({
                        containers_quote: selectedWorkplan?.containers_quote,
                      })
                    );
                  }}
                >
                  {translate("Reset")}
                </Button>
              </Box>
            </Box>
          </Box>
        ) : (
          <>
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
                  <span>Lifts:</span>
                  <Typography
                    component={"span"}
                    variant="subtitle2"
                    fontWeight={"300"}
                  >
                    {" "}
                    {selectedWorkplan?.lifts_quote}
                  </Typography>
                </Typography>
                <Box display={"flex"} alignItems={"center"} gap={"8px"}>
                  <Box display={"flex"} alignItems={"center"} gap={"4px"}>
                    <IconButton
                      onClick={() => {
                        dispatch(
                          setWorkplanAllFilter({
                            lifts_quote: Number(lifts_quote) + 1,
                          })
                        );
                      }}
                      sx={{
                        border: "1px solid #5E5E5E",
                        width: "32px",
                        height: "32px",
                      }}
                    >
                      <AddIcon />
                    </IconButton>
                    {lifts_quote}
                    <IconButton
                      onClick={() => {
                        if (lifts_quote > 0) {
                          dispatch(
                            setWorkplanAllFilter({
                              lifts_quote: Number(lifts_quote) - 1,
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
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => {
                      dispatch(
                        setWorkplanAllFilter({
                          lifts_quote: selectedWorkplan?.lifts_quote,
                        })
                      );
                    }}
                  >
                    {translate('Reset')}
                  </Button>
                </Box>
              </Box>
            </Box>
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
                  <span>Bins:</span>
                  <Typography
                    component={"span"}
                    variant="subtitle2"
                    fontWeight={"300"}
                  >
                    {" "}
                    {selectedWorkplan?.bins_quote}
                  </Typography>
                </Typography>
                <Box display={"flex"} alignItems={"center"} gap={"8px"}>
                  <Box display={"flex"} alignItems={"center"} gap={"4px"}>
                    <IconButton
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
                      <AddIcon />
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
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => {
                      dispatch(
                        setWorkplanAllFilter({
                          bins_quote: selectedWorkplan?.bins_quote,
                        })
                      );
                    }}
                  >
                    {translate('Reset')}
                  </Button>
                </Box>
              </Box>
            </Box>
          </>
        )}
      </Box>
      <Box>
        <Typography variant="subtitle2">{translate("THRESHOLD")}</Typography>

        <CustomSelect
          nestedOptions
          title={translate("Collection Cause")}
          selected={container_alarm}
          options={containerAlarmsOptions}
          handleClickRemove={(head) =>
            handleClickRemoveCity(head, "container_alarm")
          }
          handleClickOption={(data) => handleClickCity(data, "container_alarm")}
        />
      </Box>

      <Box>
        <Typography variant="subtitle2">{translate("LOGIC")}</Typography>
        <Box mt={"10px"}>
          <Box
            display={"flex"}
            alignItems={"center"}
            justifyContent={"space-between"}
            sx={{ border: (theme) => `1px solid ${theme.palette.grey9.main}` }}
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
                {<Check color="success" sx={{ opacity: bestRoute ? 1 : 0 }} />}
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
                  <AddIcon />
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
              <Button
                variant="contained"
                color="secondary"
                onClick={() => {
                  dispatch(
                    setWorkplanAllFilter({
                      bestRoute: selectedWorkplan?.best_route,
                    })
                  );
                }}
              >
                Reset
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box
        mt={"40px"}
        display={"flex"}
        justifyContent={"space-between"}
        width={"100%"}
      >
        <Button onClick={handleReset} variant={"info"}>
          {translate('Cancel')}
          Cancel
        </Button>
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-around"}
          gap={"10px"}
        >
          <Assign saveWorkplan previewScreen hideBtn />
          {
            <FavoriteButton
              sx={{}}
              favoriteSelected={selectedWorkplan}
              onClick={() => setOpenFavModal("save")}
              variant={"outlined"}
              color={"inherit"}
              startIcon={
                !selectedWorkplan ? (
                  <FavoriteOutlined fontSize="small" />
                ) : (
                  <FavoriteBorder fontSize="small" sx={{ fill: "#000" }} />
                )
              }
            >
              <Typography1 isFavorite={selectedWorkplan}>
                {translate('Save To My List')}
              </Typography1>
            </FavoriteButton>
          }

          <Execute autoSelect={true} />
        </Box>
      </Box>
    </Box>
  );
};

export default Preview;
