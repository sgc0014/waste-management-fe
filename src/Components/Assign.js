import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  Checkbox,
  ClickAwayListener,
  Fade,
  FormControl,
  FormControlLabel,
  InputLabel,
  Popper,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import { difference, isEmpty } from "lodash";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  assignWorkplanSave,
  saveWorkplanSave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import WorkplanBtn from "@/assets/images/workplanBtn.svg";
import FavoriteButton from "./FavoriteButton";
import SaveWorkplan from "./SaveWorkplan";
import { useTranslation } from "react-i18next";

const Typography1 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isFavorite",
})(({ theme, isFavorite }) => ({
  fontSize: "14px",
  fontWeight: 400,
  lineHeight: "24px",
  textTransform: "capitalize",
  color: isFavorite ? "white" : "black",
  "&:hover": {
    color: isFavorite ? "white" : "black",
  },
}));
const Typo5 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "18.75px",
}));
function Assign({
  customPopper,
  saveWorkplan = false,
  previewScreen = false,
  hideBtn = false,
  preSelectedWorkplan,
}) {
  const dispatch = useDispatch();
  const {
    is_active,
    selectedWorkplan,
    destinations,
    assignedVechile,
    drivers,
    vechiles,
    disposal_city,
    type,
    driverList,
    disposal_vehicle,
    vehicles,
  } = useSelector((state) => state.workplanReducer);

  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [tabValue, setTabValue] = React.useState(0);
  const [openNameModal, setOpenNameModal] = React.useState(false);

  const handleClickAssign = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? "transition-popper" : undefined;

  const handleSaveWorkplan = () => {
    if (saveWorkplan) {
      dispatch(
        saveWorkplanSave(null, (data) => {
          console.log("testt==>", data);
          dispatch(
            assignWorkplanSave(
              {
                drivers: data?.finalDrivers.map((el) => el?.id),
                assignedVechile: assignedVechile,
                id: data?.id,
                driver:
                  data?.finalDrivers && !!data?.finalDrivers.length
                    ? data?.finalDrivers[0]?.id
                    : undefined,
                vechile:
                  data?.finalVehicle && !!data?.finalVehicle.length
                    ? data?.finalVehicle[0]
                    : undefined,
              },
              is_active,
              () => {
                toast.success("Workplan assigned successfully.");
                setOpen(false);
              }
            )
          );
        })
      );
      return;
    } else {
      const selected = preSelectedWorkplan ?? selectedWorkplan;
      const driverIds = drivers && drivers.map((el) => el?.id);
      const oldDriverIds =
        selected?.drivers && selected?.drivers.map((el) => el?.id);
      const newDriverIds = difference(oldDriverIds, driverIds);

      const newVechileIds = selected?.vehicles
        ? difference(
            selected?.vehicles.map((el) => el?.licence_plate),
            vehicles
          )
        : [];
      if (
        (is_active === "driver" && drivers && !!drivers.length) ||
        (is_active === "vehicle" && vehicles && !!vehicles.length)
      ) {
        dispatch(
          assignWorkplanSave(
            {
              drivers: drivers && drivers.map((el) => el?.id),
              assignedVechile: vehicles,
              id: preSelectedWorkplan?.id ?? selectedWorkplan?.id,
              driver: drivers && !!drivers.length ? drivers[0]?.id : undefined,
              vechile: vehicles && !!vehicles.length ? vehicles[0] : undefined,
              removeDriverIds: newDriverIds,
              removeVechileIds: newVechileIds,
            },
            is_active,
            () => {
              toast.success("Workplan assigned successfully.");
              setOpen(false);
            }
          )
        );
      } else {
        toast.error(
          is_active === "driver"
            ? "Please choose atleast one driver/vehicle"
            : "Please choose atleast one vehicle/driver"
        );
      }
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
    setOpen(false);
  };
  const {t:translate} = useTranslation()

  return (
    <div>
      <SaveWorkplan
        handleSaveWorkplan={handleSaveWorkplan}
        setOpen={setOpenNameModal}
        open={openNameModal}
      />
      <FavoriteButton
        id={"assign"}
        onClick={handleClickAssign}
        variant={"outlined"}
        color={"inherit"}
        startIcon={<WorkplanBtn id="assign" fontSize="small" />}
      >
        <Typography1>
          {type === "truck"
            ? !isEmpty(disposal_city) || !isEmpty(disposal_vehicle)
              ? translate("Assigned to Vehicle / City")
              : translate("Assign to Vehicle / City")
            : type === "container"
            ? drivers && !!drivers.length
              ? `${translate("Assign To Driver")}/${translate("Vehicle")}`
              : `${translate("Assign To Driver")}/${translate("Vehicle")}`
            : `${translate("Assign To Driver")}/${translate("Vehicle")}`}
        </Typography1>
      </FavoriteButton>
      <ClickAwayListener onClickAway={clickAwayHandler}>
        <Popper
          modifiers={[
            {
              name: "offset",
              options: {
                offset: [0, 27],
              },
            },
          ]}
          sx={customPopper}
          id={id}
          open={open}
          anchorEl={anchorEl}
          transition
        >
          {({ TransitionProps }) => (
            <Fade {...TransitionProps} timeout={350}>
              <Card>
                <CardContent>
                  <Box
                    sx={{
                      borderBottom: (theme) =>
                        `1px solid ${theme.palette.grey6.main}`,
                    }}
                  >
                    <Typography fontWeight={500}>
                      {translate("Assign to Vehicle/Drivers")}
                    </Typography>
                  </Box>
                  {type === "truck" ? (
                    <Box pt={"20px"}>
                      <Box>
                        <InputLabel sx={{ paddingBottom: "10px" }}>
                          <Typography fontSize={"14px"} color={"black"}>
                            {" "}
                            Assign Cities
                          </Typography>
                        </InputLabel>
                        <FormControl>
                          <Autocomplete
                            id="google-map-demo"
                            disablePortal
                            sx={{ width: 300 }}
                            getOptionLabel={(option) =>
                              typeof option === "string"
                                ? option
                                : option.description
                            }
                            options={destinations}
                            autoComplete
                            includeInputInList
                            filterSelectedOptions
                            value={disposal_city}
                            noOptionsText="No City"
                            onChange={(event, newValue) => {
                              dispatch(
                                setWorkplanAllFilter({
                                  disposal_city: newValue,
                                })
                              );
                            }}
                            multiple
                            renderInput={(params) => {
                              params.InputLabelProps["disableUnderline"] = true;
                              params.InputLabelProps["padding"] =
                                "13px 4px 4px 4px";

                              return (
                                <TextField
                                  {...params}
                                  style={{
                                    padding: "7px 9px",
                                    borderBottom: "none",
                                  }}
                                  variant={"standard"}
                                  placeholder={"City"}
                                  sx={{
                                    background: (theme) =>
                                      theme.palette.grey2.main,
                                  }}
                                  fullWidth
                                />
                              );
                            }}
                          />
                        </FormControl>
                      </Box>
                      <Box pt={"15px"}>
                        <InputLabel sx={{ paddingBottom: "10px" }}>
                          <Typography fontSize={"14px"} color={"black"}>
                            {" "}
                            Assign Vehicle (S)
                          </Typography>
                        </InputLabel>
                        <FormControl>
                          <Autocomplete
                            id="google-map-demo"
                            sx={{ width: 300 }}
                            getOptionLabel={(option) =>
                              typeof option === "string"
                                ? option
                                : option.description
                            }
                            options={vechiles}
                            autoComplete
                            includeInputInList
                            filterSelectedOptions
                            value={disposal_vehicle}
                            noOptionsText="No Vehicle"
                            multiple
                            onChange={(event, newValue) => {
                              dispatch(
                                setWorkplanAllFilter({
                                  disposal_vehicle: newValue,
                                })
                              );
                            }}
                            renderInput={(params) => {
                              params.InputLabelProps["disableUnderline"] = true;
                              params.InputLabelProps["padding"] =
                                "13px 4px 4px 4px";

                              return (
                                <TextField
                                  {...params}
                                  style={{
                                    padding: "7px 9px",
                                    borderBottom: "none",
                                  }}
                                  variant={"standard"}
                                  placeholder={"Vehicle"}
                                  sx={{
                                    background: (theme) =>
                                      theme.palette.grey2.main,
                                  }}
                                  fullWidth
                                />
                              );
                            }}
                          />
                        </FormControl>
                      </Box>
                    </Box>
                  ) : (
                    <Box pt={"20px"}>
                      <Box>
                        <FormControlLabel
                          checked={is_active === "vehicle"}
                          onChange={(e, checked) => {
                            if (checked) {
                              dispatch(
                                setWorkplanAllFilter({ is_active: "vehicle" })
                              );
                            } else {
                              dispatch(
                                setWorkplanAllFilter({ is_active: "driver" })
                              );
                            }
                          }}
                          style={{
                            width: "100%",
                            justifyContent: "space-between",
                            flexDirection: "row-reverse",
                            margin: 0,
                          }}
                          control={<Checkbox size="small" color={"success"} />}
                          label={<Typo5 fontSize={"small"}>Vehicle</Typo5>}
                        />
                        <FormControlLabel
                          onChange={(e, checked) => {
                            if (checked) {
                              dispatch(
                                setWorkplanAllFilter({ is_active: "driver" })
                              );
                            } else {
                              dispatch(
                                setWorkplanAllFilter({ is_active: "vehicle" })
                              );
                            }
                          }}
                          checked={is_active === "driver"}
                          style={{
                            width: "100%",
                            justifyContent: "space-between",
                            flexDirection: "row-reverse",
                            margin: 0,
                          }}
                          control={<Checkbox size="small" color={"success"} />}
                          label={
                            <Typo5 fontSize={"small"}>
                              {translate("Driver")}
                            </Typo5>
                          }
                        />
                      </Box>
                      {is_active === "driver" ? (
                        <Box>
                          <InputLabel sx={{ paddingBottom: "10px" }}>
                            <Typography fontSize={"14px"} color={"black"}>
                              {translate("Assign Driver")}
                            </Typography>
                          </InputLabel>
                          <FormControl>
                            <Autocomplete
                              id="google-map-demo"
                              sx={{ width: 300 }}
                              getOptionLabel={(option) =>
                                typeof option === "string"
                                  ? option
                                  : option?.first_name + " " + option?.last_name
                              }
                              options={driverList}
                              autoComplete
                              includeInputInList
                              value={drivers ?? []}
                              noOptionsText="No driver"
                              multiple
                              onChange={(event, newValue) => {
                                dispatch(
                                  setWorkplanAllFilter({
                                    drivers: newValue ? newValue : [],
                                  })
                                );
                              }}
                              renderInput={(params) => {
                                params.InputLabelProps[
                                  "disableUnderline"
                                ] = true;
                                params.InputLabelProps["padding"] =
                                  "2px 4px 4px 4px";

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
                                    sx={{
                                      background: "none",
                                      fontSize: "12px",
                                    }}
                                    fullWidth
                                  />
                                );
                              }}
                            />
                          </FormControl>
                        </Box>
                      ) : (
                        <Box>
                          <InputLabel sx={{ paddingBottom: "10px" }}>
                            <Typography fontSize={"14px"} color={"black"}>
                              {translate("Assign Vehicle")}
                            </Typography>
                          </InputLabel>
                          <FormControl>
                            <Autocomplete
                              id="google-map-demo"
                              sx={{ width: 200 }}
                              options={vechiles}
                              getOptionLabel={(option) =>
                                typeof option === "string"
                                  ? option
                                  : option?.licence_plate
                              }
                              autoComplete
                              includeInputInList
                              value={vehicles ?? []}
                              noOptionsText="No Vechile"
                              multiple
                              onChange={(event, newValue) => {
                                dispatch(
                                  setWorkplanAllFilter({
                                    vehicles: newValue,
                                  })
                                );
                              }}
                              renderInput={(params) => {
                                params.InputLabelProps[
                                  "disableUnderline"
                                ] = true;
                                params.InputLabelProps["padding"] =
                                  "2px 4px 4px 4px";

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
                                    fullWidth
                                    sx={{
                                      background: "none",
                                      fontSize: "12px",
                                    }}
                                  />
                                );
                              }}
                            />
                            {/* <Autocomplete
                              id="google-map-demo"
                              sx={{ width: 300 }}
                              options={vechiles}
                              autoComplete
                              includeInputInList
                              filterSelectedOptions
                              value={vehicles && vehicles.map(el => el?.licence_plate)}
                              noOptionsText="No vehicle"
                              onClose={(e, reason) => { }}
                              onChange={(event, newValue) => {
                                dispatch(
                                  setWorkplanAllFilter({
                                    assignedVechile: newValue
                                  })
                                );
                              }}
                              renderInput={(params) => {
                                params.InputLabelProps[
                                  'disableUnderline'
                                ] = true;
                                params.InputLabelProps['padding'] =
                                  '13px 4px 4px 4px';

                                return (
                                  <TextField
                                    {...params}
                                    style={{
                                      padding: '7px 9px',
                                      borderBottom: 'none'
                                    }}
                                    variant={'standard'}
                                    placeholder={'Vechile'}
                                    sx={{
                                      background: (theme) =>
                                        theme.palette.grey2.main
                                    }}
                                    fullWidth
                                  />
                                );
                              }}
                            /> */}
                          </FormControl>
                        </Box>
                      )}
                    </Box>
                  )}
                  {!hideBtn && (
                    <Box pt={"10px"}>
                      <Button
                        onClick={() =>
                          previewScreen
                            ? setOpenNameModal(true)
                            : handleSaveWorkplan("assign")
                        }
                        color={"info"}
                        variant={"contained"}
                      >
                        <Typography
                          fontSize={"small"}
                          textTransform={"capitalize"}
                        >
                          {translate("Assign")}
                        </Typography>{" "}
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Fade>
          )}
        </Popper>
      </ClickAwayListener>
    </div>
  );
}

export default Assign;
