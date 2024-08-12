import {
  Button,
  FormControlLabel,
  Popover,
  TextField,
  InputAdornment,
  Typography,
  styled,
} from "@mui/material";
import { Box } from "@mui/system";
import React, { memo,  useEffect,  useMemo } from "react";
import { Close, Search } from "@mui/icons-material";
import { isArray } from "lodash";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { useDispatch, useSelector } from "react-redux";
import useVehiclePlaces from "@/hooks/useVehiclePlaces";
import { getLinkedDriver } from "@/Redux/Action/driverAction";
import { useTranslation } from "react-i18next";

const StyledButton = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme, viewMode }) => ({
  background: "rgba(245, 248, 250, 1)",
  width: "100%",
  padding: "13px 8px",
  border: viewMode ? "1px solid rgba(214, 214, 214, 1)" : "unset",
  justifyContent: viewMode ? localStorage.getItem("language") === "he" ? "right" : "left" : "center",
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

export const AddMoreTypes = 
  ({
    quickEditPolicy
,
    options,
    selected,
    setOpenPopup,
    handleClickOption,
    nestedOptions = true,
    singleSelect = false,
    title,
    driver = false,
    altDesign = false,
    header,
    selectHeader,
    viewMode = false,
    displayValue,
    selectedCity = [],
    stateSelectedRegion = [],
    stateSelectedSite = [],
    selectedZone = [],
    vehicle = [],

  }) => {
    const dispatch = useDispatch()
  const {t:translate} = useTranslation()

    console.log('vehicle==>',vehicle,selected)
    const { linkedVehicle } = useSelector((state) => state.fleetReducer);
    const { linkedDriver } = useSelector((state) => state.driverReducer);

    

    const [anchorEl, setAnchorEl] = React.useState(null);

    const open =setOpenPopup ? quickEditPolicy && Boolean(anchorEl): Boolean(anchorEl);


   

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
      setOpenPopup && setOpenPopup(true)

    };

    const handleClose = () => {
      setAnchorEl(null);
      setOpenPopup && setOpenPopup(false)

    };

    const [selectedOptions, setSelectedOptions] = React.useState([]);
    React.useEffect(() => {
      if (selected) {
        setSelectedOptions(selected);
      }
    }, [selected,quickEditPolicy]);

    console.log("vehicle selectedOptions",driver, selectedOptions, options);

    const handleSelect = (data) => {
      if (!singleSelect) {
        if (selectedOptions.find((el) => String(el?.id) === String(data?.id))) {
          setSelectedOptions(
            selectedOptions.filter((el) => String(el?.id) !== String(data?.id))
          );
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
        setSelectedOptions(options);
      }
    };

    const [search, setSearch] = React.useState("");
  
    useEffect(() => {
      if(selectedOptions.length && !driver){
        dispatch(
          getLinkedDriver({
            
            vehicleIds:selectedOptions?.map(
              (el) => el?.id
            ),
            })
        );
      }
      
    }, [selectedOptions])    

    const finalOptions = useMemo(() => {
      return driver
        ? 
          vehicle.length !== 0
          ? linkedDriver
            ? linkedDriver.map((d) => ({
                ...d,
                name: String(d?.first_name) + String(d?.last_name),
                id: d?.id,
              }))
            : []
          : options
        : selectedCity.length !== 0 ||
          stateSelectedSite.length !== 0 ||
          stateSelectedRegion.length !== 0 ||
          selectedZone.length !== 0
        ? linkedVehicle
          ? linkedVehicle.map((d) => ({
              ...d,
              name: String(d?.vehicle_name),
              value: String(d?.vehicle_name),
            }))
          : []
        : options;
    }, [
      driver,
      options,
      selectedCity,
      stateSelectedSite,
      stateSelectedRegion,
      selectedZone,
      linkedDriver,
      linkedVehicle,
      vehicle
    ]);

    return (
      <>
        <Box
          width={"100%"}
          justifyContent={"end"}
          flex={1}
          display={"flex"}
          alignItems={"center"}
          gap={"0"}
        >
          {altDesign ? (
            <Box
              display={"flex"}
              flexDirection={"column"}
              width={"100%"}
              alignItems={"start"}
              pb={"8px"}
            >
              <Typography
                sx={{
                  fontSize: "13px",
                  textTransform: "none",
                  color: (theme) =>
                    driver
                      ? theme.palette.primary.main
                      : "rgba(50, 146, 235, 1)",
                }}
              >
                {header ??
                  (driver
                    ? translate("Assign Driver")
                    : translate("Assign Vehicle ID"))}
              </Typography>

              <StyledButton viewMode={viewMode} onClick={handleClick}>
                <Typography
                  sx={{
                    fontSize: "13px",
                    textTransform: "none",
                    color: (theme) =>
                      driver
                        ? theme.palette.primary.main
                        : "rgba(50, 146, 235, 1)",
                  }}
                >
                  {selectHeader ?? translate("Select")}
                </Typography>
              </StyledButton>
            </Box>
          ) : (
            <StyledButton onClick={handleClick}>
              <Typography
                style={{
                  fontSize: "13px",
                  textTransform: "none",
                  color: "rgba(50, 146, 235, 1)",
                }}
              >
                {driver
                  ? translate("Driver") + " +"
                  : translate("Vehicle ID") + " +"}
              </Typography>
            </StyledButton>
          )}
        </Box>
        <Popover
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          disableScrollLock={true}
          PaperProps={{
            sx: {
              boxShadow: "0px 0px 50px rgba(82, 63, 105, 0.15)",
              borderRadius: "6px",
              marginTop: "6px",
              padding: "24px 19px 2px 19px",
              width: "259px",
            direction:localStorage.getItem("language") === "he" ? "rtl" : "ltr",

            },
          }}
        >
          {viewMode ? (
            <Box>
              <Box
                overflow={"scroll"}
                maxHeight={"157px"}
                display={"flex"}
                flexDirection={"column"}
              >
                {selectedOptions &&
                  selectedOptions.map((head) => {
                    return (
                      <>
                        <Box
                          display={"flex"}
                          width={"100%"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                          padding={"10px 12px 10px 0"}
                          key={head?.id}
                        >
                          <CheckboxLabel
                            sx={{
                              color: (theme) => theme.palette.grey.dark,
                            }}
                          >
                            {driver
                              ? String(head?.first_name) +
                                " " +
                                String(head?.last_name)
                              : head?.vehicle_name}
                          </CheckboxLabel>
                        
                        </Box>
                      </>
                    );
                  })}
              </Box>
            </Box>
          ) : (
            <Box
              sx={{
                direction:
                  localStorage.getItem("language") === "he" ? "rtl" : "ltr",
              }}
            >
              <Box display={"flex"} flexDirection={"column"}>
                <Box padding={"5px 0 10px 0"}>
                  <Typography fontSize={"12px"}>
                    {translate(title) ?? ""}
                  </Typography>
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
                <Box
                  overflow={"scroll"}
                  maxHeight={"157px"}
                  display={"flex"}
                  flexDirection={"column"}
                >
                  {finalOptions &&
                    isArray(finalOptions) &&
                    finalOptions
                      .filter((el) =>
                        nestedOptions
                          ? el?.name
                              .toLowerCase()
                              .includes(search.toLowerCase())
                          : el.toLowerCase().includes(search.toLowerCase())
                      )
                      .map((head) => (
                        <FormControlLabel
                          sx={{}}
                          control={
                            <StyledCheckbox
                              color="primary"
                              isActive={selectedOptions.find(
                                (d) => String(d?.id) === String(head?.id)
                              ) ? true : false} 
                              checked={selectedOptions.find(
                                (d) => String(d?.id) === String(head?.id)
                              ) ? true : false} 
                              onClick={() => handleSelect(head)}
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
              </Box>

              <Box
                display={"flex"}
                gap={"10px"}
                alignItems={"center"}
                p={"5px 0 10px 0"}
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
                  {translate("Apply")}
                </Button>
              </Box>
            </Box>
          )}
        </Popover>
      </>
    );
  }

