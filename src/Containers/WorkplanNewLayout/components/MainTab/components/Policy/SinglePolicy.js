import {
  Stack,
  Button,
  FormControlLabel,
  Popover,
  TextField,
  InputAdornment,
  Typography,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import {
  deleteWorkplanPolicySave,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  DeleteOutline,
  Edit,
  KeyboardArrowRight,
  Search,
} from "@mui/icons-material";
import pcSvg from "@/assets/images/pc.svg";
import pcSuccessSvg from "@/assets/images/pcSuccess.svg";
import { isArray, isEmpty } from "lodash";
import moment from "moment";
import CustomDialog from "@/Components/CustomDialog";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { translate } from "@/helpers/common";
import { AddMoreTypes } from "./AddMoreTypes";

export const SinglePolicy = ({
  Vehicles,
  driverList,
  policy,
  create,
  setCreate,
  workplanPolicyLoading,
  setPolicyMode,
  setNameMode,
  setName,
  selectedPolicy,
}) => {
  const dispatch = useDispatch();
  const [openDelete, setOpenDelete] = useState(false);
  const [vehicle, setVehicle] = useState([]);
  const [driver, setDriver] = useState([]);
  const [containerGroup, setContainerGroup] = useState([]);
  const [containerRegion, setContainerRegion] = useState([]);
  const [containerSite, setContainerSite] = useState([]);

  console.log(
    "vehicle",
    vehicle,
    "driver",
    driver,
    containerGroup,
    containerRegion,
    containerSite
  );

  useEffect(() => {
    if (policy) {
      setVehicle(policy?.assigned_vehicles);
      setDriver(policy?.assigned_drivers);
      setContainerGroup(policy?.container_groups);
      setContainerRegion(policy?.container_regions);
      setContainerSite(policy?.container_sites);
    }
  }, [policy]);

  const handleCloseDeleteModal = (value) => {
    setOpenDelete(false);
  };

  const handleConfirmDelete = () => {
    dispatch(deleteWorkplanPolicySave(openDelete));
    setOpenDelete(false);
  };

  return (
    <Stack mt={"15px"} flexDirection={"column"}>
      <Stack flexDirection={"row"} gap={"5px"}>
        <CustomDialog
          onClose={handleCloseDeleteModal}
          open={openDelete}
          onConfirm={handleConfirmDelete}
          title={"Are you sure you want to delete the policy?"}
        />
        <Box
          onClick={() => {}}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
          width={"48px"}
          height={"48px"}
          sx={{ background: (theme) => theme.palette.grey7.main }}
          borderRadius={"7px"}
        >
          {selectedPolicy?.includes(policy?.id) ? (
            <img src={pcSuccessSvg} alt="charger" />
          ) : (
            <img src={pcSvg} alt="charger" />
          )}
        </Box>
        <Stack
          flexDirection={"row"}
          justifyContent={"space-between"}
          width={"100%"}
        >
          <Box>
            <Box display={"inline-flex"} alignItems={"center"} gap={"5px"}>
              <Typography
                padding={"5px 10px"}
                borderRadius={"7px"}
                sx={{
                  color: (theme) =>
                    selectedPolicy?.includes(policy?.id)
                      ? theme.palette.success.main
                      : "black",
                }}
                style={{ fontSize: "16px", fontWeight: 400 }}
              >
                {policy?.name ?? ""}
              </Typography>
              <>
                <Edit
                  fontSize="small"
                  onClick={() => {
                    dispatch(
                      setWorkplanAllFilter({
                        editWorkplanPolicy: policy,
                      })
                    );
                    setCreate(true);
                    setNameMode("saved");
                    setName(policy?.name);
                    setPolicyMode("view");
                    let newStateActiveTasks = [];
                    let newCollectedContainerNumber = [0, 100];
                    let newCollectedWeight = [0, 100];
                    let newWorkingHr = [0, 24];
                    if (policy?.collection_container_number !== null) {
                      newStateActiveTasks.push("collectedContainerNumber");
                      newCollectedContainerNumber[1] =
                        policy?.collection_container_number;
                    }
                    if (policy?.collection_container_weight !== null) {
                      newStateActiveTasks.push("collection_container_weight");
                      newCollectedWeight[1] =
                        policy?.collection_container_weight;
                    }
                    if (policy?.working_hour !== null) {
                      newStateActiveTasks.push("workingHours");
                      newWorkingHr[1] = policy?.working_hour;
                    }
                    dispatch(
                      setWorkplanAllFilter({
                        policyName: policy?.name,
                        is_overwrite_container_full_alarm:
                          policy?.is_overwrite_container_full_alarm,
                        selectedDriver: policy?.assigned_drivers ?? [],
                        selectedVechile: policy?.assigned_vehicles ?? [],
                        thresholdList:
                          policy?.reason_choice && !isEmpty(policy?.full_range)
                            ? [
                                {
                                  threshold_value: [0, policy?.full_range],
                                  threshold_type: "FULL",
                                },
                              ]
                            : [
                                {
                                  threshold_value: [0, policy?.full_range],
                                  threshold_type: "MUST_COLLECTED",
                                },
                              ],
                        bestRoute: policy?.collection_container_number,
                        target: {
                          stateActiveTasks: newStateActiveTasks,
                          collectedContainerNumber: newCollectedContainerNumber,
                          collectedContainerPercentage: [0, 100],
                          collectedWeight: newCollectedWeight,
                          workingHours: newWorkingHr,
                          total_planned: policy?.total_planned ?? 100,
                        },
                        containers: policy?.containers,
                        container_groups: policy?.container_groups,
                      })
                    );
                  }}
                  style={{ cursor: "pointer" }}
                />
                <DeleteOutline
                  fontSize="small"
                  onClick={() => {
                    if (!workplanPolicyLoading) {
                      setOpenDelete(policy);
                      return;
                    }
                    toast.info("Please wait");
                  }}
                  style={{ cursor: "pointer" }}
                />
              </>
            </Box>
            <Typography style={{ fontSize: "12px" }} color={"grey"}>
              Created {moment(policy?.created_at).format("DD/MM/YYYY")}
            </Typography>
          </Box>
          <Button
            style={{ flex: 1, maxWidth: "134px" }}
            variant="outlined"
            color={selectedPolicy?.includes(policy?.id) ? "success" : "primary"}
            onClick={() => {
              dispatch(
                setWorkplanAllFilter({
                  selectedPolicy: selectedPolicy?.includes(policy?.id)
                    ? selectedPolicy.filter((d) => d !== policy?.id)
                    : [...selectedPolicy, policy?.id],
                })
              );
            }}
          >
            {selectedPolicy?.includes(policy?.id) ? "Selected" : "Select"}
          </Button>
        </Stack>
      </Stack>
      <Stack mt={"10px"} flexDirection={"row"} gap={"5px"}>
        <AddMoreTypes
          title={"Add Vehicle Id"}
          selected={vehicle}
          options={
            Vehicles
              ? Vehicles.map((d) => ({
                  ...d,
                  name: String(d?.vehicle_name),
                  id: String(d?.vehicle_name),
                }))
              : []
          }
          handleClickOption={(data)=>{
            console.log('vehicle 1',data)
            setVehicle(data);

          }}
         
        />
        <AddMoreTypes
          title={"Add Driver"}
          selected={driver}
          options={
            driverList
              ? driverList.map((d) => ({
                  ...d,
                  name: String(d?.first_name) + String(d?.last_name),
                  id: d?.id,
                }))
              : []
          }
          handleClickOption={(data)=>{
            console.log('vehicle driver 1',data)
            setDriver(data);

          }}
          driver={true}
        />
        <AddPolicyTo
          policy={policy}
          containerGroup={containerGroup}
          containerRegion={containerRegion}
          containerSite={containerSite}
          options={
            driverList
              ? driverList.map((d) => ({
                  ...d,
                  name: String(d?.first_name) + String(d?.last_name),
                  id: d?.id,
                }))
              : []
          }
          handleClickRemove={(head) => {}}
          handleClickOption={(data) => {}}
        />
      </Stack>
    </Stack>
  );
};

export const AddPolicyTo = ({
  policy,
  previewMode = false,
  containerGroup,
  containerRegion,
  containerSite,
}) => {
  const { containerGroupOptions } = useSelector(
    (state) => state.workplanReducer
  );

  const { allContainers } = useSelector((state) => state.containerReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);

  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [search, setSearch] = React.useState("");

  const PolicyIcon = (color = "#7239EA") => {
    return (
      <svg
        width="15"
        height="16"
        viewBox="0 0 15 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.55263 7.2H1.97368V12.8H3.55263V7.2ZM8.28947 7.2H6.71053V12.8H8.28947V7.2ZM15 14.4H0V16H15V14.4ZM13.0263 7.2H11.4474V12.8H13.0263V7.2ZM7.5 1.808L11.6132 4H3.38684L7.5 1.808ZM7.5 0L0 4V5.6H15V4L7.5 0Z"
          fill={color}
        />
      </svg>
    );
  };

  const menuItems = [
    {
      name: "Container Group",
      options: containerGroupOptions,
      selected: containerGroup ?? [],
    },
    {
      name: "Container Region",
      options: Region
        ? Region.map((el) => ({
            name: el?.name,
            id: el?.id,
          }))
        : [],
      selected: containerRegion ?? [],
    },
    {
      name: "Container Site",
      options: Sites
        ? Sites.map((el) => ({
            name: el?.name,
            id: el?.id,
          }))
        : [],
      selected: containerSite ?? [],
    },
  ];
  return (
    <>
      <Box
        width={"100%"}
        justifyContent={"end"}
        flex={1}
        display={"flex"}
        alignItems={"center"}
        gap={"0"}
        sx={{ padding: "3px 10px" }}
      >
        <StyledButton
          onClick={handleClick}
          startIcon={PolicyIcon("black")}
          style={{ flex: 1 }}
        >
          <Typography
            style={{
              fontSize: "13px",
              textTransform: "none",
              color: "rgba(113, 113, 113, 1)",
            }}
          >
            Apply Policy to..
          </Typography>
        </StyledButton>
      </Box>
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
            padding: "3px 19px 3px 14px",
            width: "259px",
            position: "relative",
          },
        }}
      >
        {menuItems.map((menuData) => {
          return (
            <AnchorPopOver
              title={"Add " + menuData?.name}
              name={menuData?.name}
              selected={menuData?.selected}
              options={menuData?.options}
              handleClickRemove={(head) => {}}
              handleClickOption={(data) => {}}
            />
          );
        })}
      </Popover>
    </>
  );
};
export const AnchorPopOver = ({
  options,
  selected,
  handleClickOption,
  plain = false,
  nestedOptions = true,
  singleSelect = false,
  previewMode = false,
  hideSelectAll,
  title,
  driver = false,
  name,
}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  console.log("previewMode", previewMode);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [selectedOptions, setSelectedOptions] = React.useState([]);
  React.useEffect(() => {
    if (selected) {
      setSelectedOptions(selected);
    }
  }, [selected]);

  const handleSelect = (data) => {
    if (!singleSelect) {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions(selectedOptions.filter((el) => el !== data));
      } else {
        setSelectedOptions([...selectedOptions, data]);
      }
    } else {
      if (selectedOptions.find((el) => el === data)) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions([data]);
      }
    }
  };

  const handleSelectDeselect = () => {
    if (selectedOptions.length === options.length) {
      setSelectedOptions([]);
    } else {
      setSelectedOptions(
        options &&
          options.map((el) => {
            return nestedOptions ? el?.value : el;
          })
      );
    }
  };

  const [search, setSearch] = React.useState("");

  return (
    <>
      <Box width={"100%"} sx={{ padding: "3px 10px" }}>
        <Box
          borderBottom={"1px solid #E2E2E2"}
          padding={"10px 0"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          onClick={handleClick}
        >
          <Typography>{name}</Typography>
          <KeyboardArrowRight />
        </Box>
      </Box>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        disableScrollLock={true}
        PaperProps={{
          sx: {
            boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
            borderRadius: "6px",
            marginTop: "6px",
            padding: "24px 19px 2px 19px",
            width: "259px",
          },
        }}
      >
        <Box>
          <Box
            overflow={"scroll"}
            maxHeight={"157px"}
            display={"flex"}
            flexDirection={"column"}
          >
            <Box padding={"5px 0 10px 0"}>
              {/* {!hideSelectAll && <Button onClick={handleSelectDeselect}>
              {selectedOptions.length === options.length
                ? translate("DESELECT ALL")
                : translate("SELECT ALL")}
            </Button>} */}
              <Typography fontSize={"12px"}>{title ?? ""}</Typography>
            </Box>

            <Box padding={"5px 0 10px 0"}>
              <TextField
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                  style: {
                    borderRadius: "7px",
                  },
                }}
                size="small"
                placeholder={translate("Search")}
              />
            </Box>

            {options &&
              isArray(options) &&
              options
                .filter((el) =>
                  nestedOptions
                    ? el?.name.toLowerCase().includes(search.toLowerCase())
                    : el.toLowerCase().includes(search.toLowerCase())
                )
                .map((head) => (
                  <FormControlLabel
                    sx={{}}
                    control={
                      <StyledCheckbox
                        color="primary"
                        isActive={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        checked={selectedOptions.includes(
                          nestedOptions ? head?.value : head
                        )}
                        onClick={() =>
                          handleSelect(nestedOptions ? head?.value : head)
                        }
                      />
                    }
                    label={
                      <CheckboxLabel>
                        {nestedOptions ? head?.name : head}
                      </CheckboxLabel>
                    }
                  />
                ))}
          </Box>

          <Box
            display={"flex"}
            gap={"10px"}
            alignItems={"center"}
            p={"5px 19px 10px 0"}
          >
            <Button
              fullWidth
              variant={"contained"}
              color="info"
              onClick={() => {
                handleClose();
                handleClickOption(selectedOptions);
              }}
            >
              Apply
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
};

export const StyledButton = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme }) => ({
  background: "rgba(245, 248, 250, 1)",
  border: "1px solid rgba(214, 214, 214, 1)",
  width: "100%",
}));
export const CheckboxLabel = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "19px",
  color: "#7E8299",
  textTransform: "uppercase",
}));
