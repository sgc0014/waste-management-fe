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
import React, { memo, useMemo } from "react";
import { Close, Search } from "@mui/icons-material";
import { isArray } from "lodash";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import { translate } from "@/helpers/common";
import { useSelector } from "react-redux";
import useVehiclePlaces from "@/hooks/useVehiclePlaces";

const StyledButton = styled((props) => {
  const { ...other } = props;
  return <Button {...other} />;
})(({ theme, viewMode }) => ({
  background: "rgba(245, 248, 250, 1)",
  width: "100%",
  padding: "13px 8px",
  border: viewMode ? "1px solid rgba(214, 214, 214, 1)" : "unset",
  justifyContent: viewMode ? "left" : "center",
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

export const AddMoreTypes = memo(
  ({
    options,
    selected,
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
  }) => {
    const { Sites } = useSelector((state) => state.siteReducer);
    const { Region } = useSelector((state) => state.regionReducer);
    const { Cities } = useSelector((state) => state.cityReducer);
    const { Zones } = useSelector((state) => state.zoneReducer);

    const [anchorEl, setAnchorEl] = React.useState(null);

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

    console.log("vehicle selectedOptions", selectedOptions, options);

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

    const memoizedCities = useMemo(() => {
      return Cities.filter((d) => selectedCity.includes(d?.name)) || [];
    }, [Cities, selectedCity]);

    const memoizedZone = useMemo(() => {
      return Zones.filter((d) => selectedZone.includes(d?.name)) || [];
    }, [Zones, selectedZone]);

    const memoizedSite = useMemo(() => {
      return Sites.filter((d) => stateSelectedSite.includes(d?.name)) || [];
    }, [Sites, stateSelectedSite]);

    const memoizedRegion = useMemo(() => {
      return Region.filter((d) => stateSelectedRegion.includes(d?.name)) || [];
    }, [Region, stateSelectedRegion]);
    const memoizedCustomer = useMemo(() => [], []);

    const { linkedVehicle } = useVehiclePlaces(
      memoizedCities,
      memoizedZone,
      memoizedSite,
      memoizedRegion,
      memoizedCustomer,
      open
    );


      const finalOptions = useMemo(() => {
        return  driver
        ? options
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
      }, [driver, options,selectedCity,stateSelectedSite,stateSelectedRegion,selectedZone,linkedVehicle]);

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
                {header ?? (driver ? "Assign Driver" : "Assign Vehicle ID")}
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
                  {selectHeader ?? "Select"}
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
                {driver ? "Driver +" : "Vehicle ID +"}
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
                          <Close
                            fontSize="small"
                            sx={{
                              fill: (theme) => theme.palette.grey.dark,
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              let newOption = selected.filter(
                                (d) => String(d?.id) !== String(head?.id)
                              );
                              handleClickOption(newOption);

                              setSelectedOptions(newOption);
                            }}
                          />
                        </Box>
                      </>
                    );
                  })}
              </Box>
            </Box>
          ) : (
            <Box>
              <Box display={"flex"} flexDirection={"column"}>
                <Box padding={"5px 0 10px 0"}>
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
                              )}
                              checked={selectedOptions.find(
                                (d) => String(d?.id) === String(head?.id)
                              )}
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
          )}
        </Popover>
      </>
    );
  }
);
