import { AdapterMoment } from "@/Components/DatePickers/AdapterMoment";
import { FilterAlt } from "@mui/icons-material";
import {
  Box,
  Button,
  ClickAwayListener,
  FormControlLabel,
  InputAdornment,
  Popover,
  TextField,
  Typography,
  styled
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchWorkplan,
  onSelectCurrentWorkplan,
  resetWorkplan,
  setWorkplanAllFilter
} from "../../../../Redux/Action/workplanAction";




import { FillButton } from "@/Components/Buttons";
import CustomMultiSelect from "@/Components/CustomMultiSelect/CustomMultiSelect";
import { Search } from "@mui/icons-material";
import FormControl from "@mui/material/FormControl";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { debounce } from "lodash";
import FilterCalendar from "./FilterCalendar";
import { CheckIsItAccessible } from "@/Helper";
import { getAllSitesWithLimitedData } from "@/Redux/Action/siteAction";
import { getAllRegionWithLimitedData } from "@/Redux/Action/regionAction";
import { getAllCitiesWithLimitedData } from "@/Redux/Action/cityAction";
import { getAllZonesWithLimitedData } from "@/Redux/Action/zoneAction";
import { getAllCustomers } from "@/Redux/Action/userAction";
import { getAllVehicleLimited } from "@/Redux/Action/fleetAction";
import { getLimitedDriver } from "@/Redux/Action/driverAction";
import { useTranslation } from "react-i18next";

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
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: theme.palette.grey4.main,
  fontSize: "14px",
}));
const StyledFormControlLabel = styled((props) => {
  const { ...other } = props;
  return <FormControlLabel {...other} />;
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
}));

function WorkpanListHeader({

}) {
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filterAnchor, setFilterAnchor] = React.useState(null);
  const filterOpen = Boolean(filterAnchor);
  const handleFilterClick = (event) => {
    setFilterAnchor(event.currentTarget);
  };
  const handleFilterClose = () => {
    setFilterAnchor(null);
  };
  const dispatch = useDispatch();

  const {
    searchWord,
    searchCity,
    searchSite, searchZone,
    searchRegion,
    searchStatus,
    searchCustomer,
    searchVehicle,
    searchDriver,

    searchExecutedDate,
    workplanType,
    searchPeriod,
  } = useSelector((state) => state.workplanReducer);

  const { allCustomer } = useSelector((state) => state.userReducer);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);

  const { Drivers } = useSelector((state) => state.driverReducer);
  const { Vehicles } = useSelector((state) => state.fleetReducer);

  const {t:translate} = useTranslation()

  useEffect(() => {
    if (filterOpen) {

      dispatch(getAllSitesWithLimitedData());
      dispatch(getAllRegionWithLimitedData());
      dispatch(getAllCitiesWithLimitedData());
      dispatch(getAllZonesWithLimitedData());
      dispatch(getAllCustomers())
      dispatch(getAllVehicleLimited());
      dispatch(getLimitedDriver());

    }


  }, [filterOpen]);

  const [period, setPeriod] = React.useState("Today");
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = (event) => {
    console.log("a");
    // if (
    //   anchorRef.current &&
    //   event &&
    //   anchorRef.current.contains(event.target)
    // ) {
    //   return;
    // }

    setIsOpen(false);
  };

  const anchorRef = React.useRef < HTMLDivElement > null;

  function formatCheckInOutDate(date) {
    return moment(date).format("YYYY-MM-DD");
  }

  const handlePeriod = (event) => {
    const value = event.target.value;
    if (value === "today") {
      dispatch(
        setWorkplanAllFilter({
          searchDateFrom: moment().format("YYYY-MM-DD"),
          searchDateTo: moment().format("YYYY-MM-DD"),
        })
      );
      dispatch(fetchWorkplan(true));
    } else if (value === "week") {
      dispatch(
        setWorkplanAllFilter({
          searchDateFrom: moment().startOf("week").format("YYYY-MM-DD"),
          searchDateTo: moment().endOf("week").format("YYYY-MM-DD"),
        })
      );
      dispatch(fetchWorkplan(true));
    } else if (value === "month") {
      dispatch(
        setWorkplanAllFilter({
          searchDateFrom: moment().startOf("month").format("YYYY-MM-DD"),
          searchDateTo: moment().endOf("month").format("YYYY-MM-DD"),
        })
      );
      dispatch(fetchWorkplan(true));
    } else {
      dispatch(
        setWorkplanAllFilter({
          searchDateFrom: moment().startOf("year").format("YYYY-MM-DD"),
          searchDateTo: moment().endOf("year").format("YYYY-MM-DD"),
        })
      );
    }
    dispatch(
      setWorkplanAllFilter({
        searchPeriod: value,
      })
    );

    dispatch(fetchWorkplan(true));
  };

  const handleSelectWorkplan = (workplan) => {
    dispatch(onSelectCurrentWorkplan(workplan));
  };

  const handleApply = () => {
    setFilterAnchor(null);
    dispatch(fetchWorkplan());

    //reset selected workplan
    dispatch(
      setWorkplanAllFilter({ selectedWorkplan: null }))
    dispatch(resetWorkplan())
  };

  const debouncedFunction = React.useCallback(
    debounce(() => {
      dispatch(fetchWorkplan(true));
    }, 1000),
    []
  );

  const handleSearch = (value) => {
    dispatch(
      setWorkplanAllFilter({
        searchWord: value,
      })
    );

    debouncedFunction();
  };
  const isRtl = localStorage.getItem("language") === "he";


  return (
    <Box p={"30px 10px 0px 10px"}>
      <Box
        sx={{
          display: "flex",
          gap: "5px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
        textAlign={"left"}
      >
        <Typography>{translate("Workplan List")}</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <TextField
            sx={{
              maxWidth: "250px",
              mr: "10px",
              backgroundColor: "#F5F8FA",
              height: "44px",
              outline: "none",
              borderRadius: "6px",
              fontSize: "13px",
              border: "none !important",
              textAlign: "left",

              "& fieldset": {
                borderWidth: 0,
              },
            }}
            value={searchWord}
            onChange={(e) => {
              handleSearch(e.target.value);
            }}
            variant="outlined"
            placeholder={translate("Search Workplans")}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start" size={"14"} color={"#B5B5C3"}>
                  <Search />
                </InputAdornment>
              ),
              style: { height: "100%" },
            }}
          />

          <Button
            variant=""
            className="btn btn-filter"
            onClick={handleFilterClick}
          >
            <FilterAlt style={{ marginRight: "6px" }} /> {translate("FILTER")}
          </Button>

          <Popover
            id={"1"}
            open={filterOpen}
            anchorEl={filterAnchor}
            onClose={handleFilterClose}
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
            padding:isRtl ? "10px 19px 2px 2px" : "10px 2px 2px 19px",

                width: "263px",
              },
            }}
          >
            <Box display={"flex"} flexDirection={"column"}
        dir={isRtl ? 'rtl' : 'ltr'}
            
            >
              <Box
                display={"flex"}
                gap={"10px"}
                alignItems={"center"}
                p={"0px 19px 10px 5px"}
              ></Box>
              <Typography>{translate("Advanced Search")}</Typography>
              <Box sx={{ margin: "1.5rem 0 1rem 0" }}>
                {/* <TextField
                  sx={{
                    maxWidth: "250px",
                    mr: "1rem",
                    backgroundColor: "#F5F8FA",
                    height: "44px",
                    outline: "none",
                    borderRadius: "6px",
                    fontSize: "13px",
                    border: "none !important",
                    textAlign: "left",

                    "& fieldset": {
                      borderWidth: 0,
                    },
                  }}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                  }}
                  variant="outlined"
                  placeholder={"Search Workplans"}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        size={"14"}
                        color={"#B5B5C3"}
                      >
                        <Search />
                      </InputAdornment>
                    ),
                    style: { height: "100%" },
                  }}
                /> */}
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  marginRight: isRtl ?0 :"1rem",
                  marginLeft: isRtl ?"1rem":0,
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    marginRight: "1rem",
                    flexDirection: "column",
                    gap: "1rem",
                    maxHeight: '350px',
                    overflow: 'scroll'
                  }}
                >
                  {CheckIsItAccessible("assignCustomer", "customer") && (

                    <CustomMultiSelect
                      options={allCustomer?.results}
                      displayValue="customer_name"
                      placeholder={translate("Customer")}
                      selectedValues={searchCustomer}
                      onSelect={(data) => {
                        dispatch(
                          setWorkplanAllFilter({
                            searchCustomer: data,
                          })
                        );
                      }}
                      onRemove={(data) => {
                        dispatch(
                          setWorkplanAllFilter({
                            searchCustomer: data,
                          })
                        );
                      }}

                      onIt={true}

                    />
                  )}
                  <CustomMultiSelect
                    options={Vehicles}
                    displayValue="vehicle_name"
                    placeholder={translate("Vehicles")}
                    selectedValues={searchVehicle}
                    onSelect={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchVehicle: data,
                        })
                      );
                    }}
                    onRemove={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchVehicle: data,
                        })
                      );
                    }}

                    onIt={true}

                  />
                  <CustomMultiSelect
                    options={Drivers}
                    displayValue="first_name"
                    placeholder={translate("Drivers")}
                    selectedValues={searchDriver}
                    onSelect={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchDriver: data,
                        })
                      );
                    }}
                    onRemove={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchDriver: data,
                        })
                      );
                    }}

                    onIt={true}

                  />
                  <CustomMultiSelect
                    options={Cities}
                    displayValue="name"
                    placeholder={translate("City/Area")}
                    selectedValues={searchCity}
                    onSelect={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchCity: data,
                        })
                      );
                    }}
                    onRemove={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchCity: data,
                        })
                      );
                    }}

                    onIt={true}

                  />
                  <CustomMultiSelect
                    options={Zones}
                    displayValue="name"
                    placeholder={translate("Zones")}
                    selectedValues={searchZone}
                    onSelect={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchZone: data,
                        })
                      );
                    }}
                    onRemove={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchZone: data,
                        })
                      );
                    }}

                    onIt={true}

                  />
                  <CustomMultiSelect
                    options={Region}
                    displayValue="name"
                    placeholder={translate("Region")}
                    selectedValues={searchRegion}
                    onSelect={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchRegion: data,
                        })
                      );
                    }}
                    onRemove={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchRegion: data,
                        })
                      );
                    }}

                    onIt={true}

                  />
                  <CustomMultiSelect
                    options={Sites}
                    displayValue="name"
                    placeholder={translate("Site")}
                    selectedValues={searchSite}
                    onSelect={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchSite: data,
                        })
                      );
                    }}
                    onRemove={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchSite: data,
                        })
                      );
                    }}

                    onIt={true}

                  />
                  <CustomMultiSelect
                    options={workplanType}
                    displayValue="name"
                    placeholder={translate("Status")}
                    selectedValues={searchStatus}
                    onSelect={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchStatus: data,
                        })
                      );
                    }}
                    onRemove={(data) => {
                      dispatch(
                        setWorkplanAllFilter({
                          searchStatus: data,
                        })
                      );
                    }}

                    onIt={true}

                  />
                  <Box>
                    <Box>
                      <LocalizationProvider dateAdapter={AdapterMoment}>
                        <Typography fontWeight={400} sx={{ margin: ".5rem 0" }}>
                          {translate("Last Executed")}
                        </Typography>
                        <ClickAwayListener onClickAway={handleClose}>
                          <DatePicker
                            ref={anchorRef}
                            value={searchExecutedDate}
                            onChange={(newValue) => {
                              dispatch(
                                setWorkplanAllFilter({
                                  searchExecutedDate: newValue,
                                })
                              );
                              setIsOpen(false);
                            }}
                            PopoverProps={{
                              onClose: () => {
                                setIsOpen(false);
                              },
                            }}
                            onClose={() => {
                              setIsOpen(true);
                            }}
                            open={isOpen}
                            renderInput={(params) => (
                              <TextField
                                onClick={() => {
                                  setIsOpen(true);
                                }}
                                {...params}
                                size="small"
                                fullWidth
                                placeholder={translate("Select Date")}
                              />
                            )}
                          />
                        </ClickAwayListener>
                      </LocalizationProvider>
                    </Box>

                  </Box>
                </Box>
                <Box width={'100%'} sx={{ margin: "1rem 0" }}>
                  <FillButton style={{ width: '100%' }} onClick={handleApply}>
                    {translate("Apply")}
                  </FillButton>
                </Box>
              </Box>
            </Box>
          </Popover>
        </Box>
        <Box
          p={"18px 0"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"flex-start"}
        >
          <Box sx={{ marginRight: "5px", maxWidth: "250px" }}>
            <FilterCalendar />
          </Box>
          <Box style={{ maxWidth: "200px" }}>
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
              {/* <InputLabel id="demo-select-small-label">Age</InputLabel> */}
              <Select
                labelId="demo-select-small-label"
                id="demo-select-small"
                value={searchPeriod}
                placeholder="Select"
                onChange={handlePeriod}
                sx={{ color: "#B5B5C3" }}
              >
                <MenuItem value={"today"}>{translate("Today")}</MenuItem>
                <MenuItem value={"week"}>{translate("This Week")}</MenuItem>
                <MenuItem value={"month"}>{translate("This Month")}</MenuItem>
                <MenuItem value={"year"}>{translate("This Year")}</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default WorkpanListHeader;
