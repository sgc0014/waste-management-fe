import RoomIcon from "@mui/icons-material/Room";
import {
  Box,
  ClickAwayListener,
  Divider,
  Drawer,
  Grid,
  Tab,
  Tabs,
  Tooltip,
  Typography
} from "@mui/material";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";

import _, { debounce, groupBy } from "lodash";
import containerFilter from "../../../../assets/images/containerFilter.svg";
import dumpTruck from "../../../../assets/images/dump-truck.svg";
import mapFilterSvg from "../../../../assets/images/mapFilter.svg";
import workplanFilter from "../../../../assets/images/workplanFilter.svg";

import "../custom.css";

// import Test from '../../../../assets/images/Marker.png';
import {
  Close,
  KeyboardArrowRight
} from "@mui/icons-material";
import { IconButton } from "@mui/material";
import { styled } from "@mui/system";
import { useEffect, useMemo, useRef, useState } from "react";
import ContainerList from "./ContainerList";
import VehicleList from "./VehicleList";

import { translate } from "@/helpers/common";
import ContainerRoute from "./ContainerRoute";
import TruckWeightTab from "./TruckWeight";
import TruckWeightList from "./TruckWeightList";
import VehicleRoute from "./VehicleRoute";
import WorkplanList from "./WorkplanList";

import containerSvg from "./../../../../assets/images/containerSvg.svg";
import filterSvg from "./../../../../assets/images/filter.svg";
import truckSvg from "./../../../../assets/images/truck.svg";
import workplanSvg from "./../../../../assets/images/workplanSvg.svg";

function Header({
  selectedCity,
  selectedZone,
  selectedVechile,
  selectedDate,
  selectedMeasures,
  newVechiles,
  setNewVechiles,
  setPickDate,
  setVechilesList,
  vechilesList,
  pickDate,
  singleVehicleMode,
  handleVehicleClick,
  isLoaded,
  handleCitySearchClick,
  handleLocationClick,
  containersList,
  setContainersList,
  setContainersMarkerList,
  handleResetSearchMode,
  setTruckWeightList,
  truckWeightList,
  pins,
  setShowPins,
  route,
  setShowRoute,
  containerPins,
  setShowContainerPins,
  activeMapTab,
  setActiveMapTab,
  setZoom,
  setContainersLiftsList,
  containersLiftsList,
  containersMarkerList,

}) {
  const dispatch = useDispatch();
  const { containers, searchValue, searchMode, loading } = useSelector(
    (state) => state.mapReducer
  );


  return (
    <Grid
      container
      spacing={2}
      sx={{
        padding: "1rem 0",
      }}
    >
      <Grid item xs={4}>
        <Box
          display={"flex"}
          ml={"30px"}
          flexDirection={"column"}
          justifyContent={"start"}
          alignItems={"start"}
        >
          <Typography level="h2" fontSize="lg" sx={{ mb: 0.5 }}>
            {translate("Map")}
          </Typography>
          <Box display={"flex"} gap={"85px"}>
            <MapFilter
              setPickDate={setPickDate}
              pickDate={pickDate}
              setNewVechiles={setNewVechiles}
              setVechilesList={setVechilesList}
              vechilesList={vechilesList}
              singleVehicleMode={singleVehicleMode}
              handleVehicleClick={handleVehicleClick}
              isLoaded={isLoaded}
              handleCitySearchClick={handleCitySearchClick}
              containersList={containersList}
              setContainersList={setContainersList}
              setContainersMarkerList={setContainersMarkerList}
              handleResetSearchMode={handleResetSearchMode}
              newVechiles={newVechiles}
              handleLocationClick={handleLocationClick}
              setTruckWeightList={setTruckWeightList}
              truckWeightList={truckWeightList}
              pins={pins}
              setShowPins={setShowPins}
              route={route}
              setShowRoute={setShowRoute}
              containerPins={containerPins}
              setShowContainerPins={setShowContainerPins}
              activeMapTab={activeMapTab}
              setActiveMapTab={setActiveMapTab}
              setZoom={setZoom}
              setContainersLiftsList={setContainersLiftsList}
              containersLiftsList={containersLiftsList}
              containersMarkerList={containersMarkerList}

            />
            <ContainerFilter
              newVechiles={newVechiles}
              setNewVechiles={setNewVechiles}
              setVechilesList={setVechilesList}
              vechilesList={vechilesList}
              isLoaded={isLoaded}
              handleCitySearchClick={handleCitySearchClick}
              containersList={containersList}
              setContainersList={setContainersList}
              setContainersMarkerList={setContainersMarkerList}
              activeMapTab={activeMapTab}
              setActiveMapTab={setActiveMapTab}
              containerPins={containerPins}
              setShowContainerPins={setShowContainerPins}
              setZoom={setZoom}
            />
            <WorkplanFilter
              newVechiles={newVechiles}
              setNewVechiles={setNewVechiles}
              setVechilesList={setVechilesList}
              vechilesList={vechilesList}
              isLoaded={isLoaded}
              containersList={containersList}
              setContainersList={setContainersList}
              setContainersMarkerList={setContainersMarkerList}
              activeMapTab={activeMapTab}
              setActiveMapTab={setActiveMapTab}
              setZoom={setZoom}
            />
            <TruckWeight
              setTruckWeightList={setTruckWeightList}
              truckWeightList={truckWeightList}
              isLoaded={isLoaded}
              activeMapTab={activeMapTab}
              setActiveMapTab={setActiveMapTab}
              setZoom={setZoom}
            />
          </Box>
        </Box>
      </Grid>
      <Grid container spacing={3} item xs={8}>
        {/* Average */}
        <Grid container spacing={2} item xs={6}>
          <Grid item xs={3}>
            <Typography level="h2" fontSize="md" sx={{ mb: 0.5 }}>
              {translate("Showing")}:
            </Typography>
          </Grid>
          <Grid item xs={3}>
            <Tooltip title={selectedCity.join(",")}>
              <Typography variant="body2" color="grey.main">
                {translate("City")}
                <Typography color={"grey3.main"} component={"span"}>
                  {" "}
                  {searchMode === "city" && searchValue !== "Israel"
                    ? searchValue
                    : ""}
                  {"|"}
                </Typography>
              </Typography>
            </Tooltip>
          </Grid>
          <Grid item xs={3}>
            <Tooltip title={selectedZone.join(",")}>
              <Typography variant="body2" color="grey.main">
                {translate("Zones")}
                <Typography color={"grey3.main"} component={"span"}>
                  {" "}
                  {searchMode === "zone" && searchValue !== "Israel"
                    ? searchValue
                    : ""}
                  {"|"}
                </Typography>
              </Typography>
            </Tooltip>
          </Grid>
          <Grid item xs={3}>
            <Tooltip
              title={
                !!vechilesList.length
                  ? vechilesList.map((el) => el?.PLATE_ID).join(", ")
                  : []
              }
            >
              <Typography variant="body2" color="grey.main">
                {translate("Vehicles")}
                <Typography color={"grey3.main"} component={"span"}>
                  {" "}
                  {!!vechilesList.length ? vechilesList.length : ""}
                  {"|"}
                </Typography>
              </Typography>
            </Tooltip>
          </Grid>
        </Grid>
        <Grid item xs={4}>
          {selectedDate?.dateFrom && (
            <Typography variant="body2" color="text.secondary">
              {translate("Date")}:{" "}
              {selectedDate?.dateFrom && selectedDate?.dateTo
                ? `${moment(selectedDate?.dateFrom).format("D MMM YYYY")}` +
                "-" +
                `${moment(selectedDate?.dateTo).format("D MMM YYYY")}`
                : selectedDate?.dateFrom
                  ? `${moment(selectedDate?.dateFrom).format("D MMM YYYY")}`
                  : ""}
            </Typography>
          )}
        </Grid>
      </Grid>
    </Grid>
  );
}

export default Header;
const StyledTab = styled(Tab, {
  shouldForwardProp: (prop) => prop !== "isFavorite",
})(({ theme }) => ({
  color: "#181c3270",
  padding: "12px 8px",
  "&.Mui-selected": {
    color: theme.palette.text.primary,
  },
}));

const autocompleteService = { current: null };

export const MapFilter = ({
  newVechiles,
  setNewVechiles,
  setPickDate,
  pickDate,
  setVechilesList,
  vechilesList,
  singleVehicleMode,
  handleVehicleClick,
  isLoaded,
  handleCitySearchClick,
  handleLocationClick,
  containersList,
  setContainersList,
  setContainersMarkerList,
  handleResetSearchMode,
  setTruckWeightList,
  truckWeightList,
  pins,
  setShowPins,
  route,
  setShowRoute,
  containerPins,
  setShowContainerPins,
  setActiveMapTab,
  activeMapTab,
  setZoom,
  setContainersLiftsList,
  containersLiftsList,
  containersMarkerList
}) => {
  const dispatch = useDispatch();
  const { selectedCity, cityData, vechiles, zonesData, locationsData } =
    useSelector((state) => state.mapReducer);

  const [open, setOpen] = useState(null);
  const [selectedStateCity, setStateSelectedCity] = useState([]);
  const [selectedStateVechile, setSelectedStateVechile] = useState([]);
  const [personName, setPersonName] = useState([]);
  const [mapSearch, setMapSearch] = useState("");

  useEffect(() => {
    if (selectedCity) {
      setStateSelectedCity(selectedCity);
    } else {
      setStateSelectedCity(selectedStateCity);
    }
  }, [selectedCity]);

  const handleClick = (event) => {
    setOpen((prev) => !prev);
    setActiveMapTab(!open ? "mapFilter" : null);
  };

  const handleChange = (value, city = false) => {
    if (!city) {
      setSelectedStateVechile(value);
    } else {
      setStateSelectedCity(value);
    }
  };

  const handleCloseFilter = (event) => {
    if (event && event?.target?.localName === "body") {
      return;
    }
    setOpen(null);
    setValue(0);
  };

  const [value, setValue] = useState(0);

  const handleChangeTab = (event, newValue) => {
    setValue(newValue);
  };

  const [anchorEl, setAnchorEl] = useState(null);
  const [mapSearchType, setMapSearchType] = useState("All");

  const handleClickSetting = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const openSetting = Boolean(anchorEl);
  const id = openSetting ? "simple-popper" : undefined;

  const searchSetting = [
    { name: translate("All"), selected: true },
    { name: translate("City"), selected: false },
    { name: translate("Zone"), selected: false },
    { name: translate("Location"), selected: false },
  ];

  const [checked, setChecked] = useState(false);

  const handleChangeCollapse = () => {
    setChecked((prev) => !prev);
  };

  const [allList, setAllList] = useState([]);

  useEffect(() => {
    setAllList([
      ...cityData?.map((el) => {
        return {
          ...el,
          name: el?.name,
          type: "city",
          lat: el?.city_coordinates?.lat,
          lng: el?.city_coordinates?.lon,
        };
      }),
      // ...vechiles?.map(el => { return { ...el, type: 'vehicle' } })
      // ,
      ...zonesData?.map((el) => {
        return {
          ...el,
          name: el?.name,
          type: "zones",
          lat: el?.city_coordinates?.lat,
          lng: el?.city_coordinates?.lon,
        };
      }),
      ...locationsData?.map((el) => {
        return {
          ...el,
          name: el?.address,
          type: "location",
          lat: el?.latitude,
          lng: el?.longitude,
        };
      }),
    ]);
  }, [cityData, vechiles, zonesData, locationsData]);

  const [filteredList, setFilteredList] = useState([]);
  const [groubByData, setGroubByData] = useState([]);
  useEffect(() => {
    if (mapSearch && allList) {
      const data = allList?.filter((el) =>
        mapSearchType === "All"
          ? el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
          : mapSearchType.toLowerCase() === el?.type?.toLowerCase() &&
          el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
      );
      console.log("allList", data, mapSearchType, allList);

      var debounce_fun = _.debounce(function () {
        setFilteredList(data);
        setGroubByData(groupBy(data, "type"));
      }, 2000);

      debounce_fun();
    } else {
      setFilteredList([]);
      setGroubByData(groupBy([], "type"));
    }
  }, [mapSearch, allList]);

  // useEffect(() => {
  //   if (!!filteredList.length) {
  //     const latLngValue = filteredList.filter(el => el?.lat && el?.lng) ?? []

  //     handleGetCity(latLngValue)
  //   } else {
  //     handleGetCity()
  //   }
  // }, [filteredList])

  const [placeValue, setPlaceValue] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState([]);
  const loaded = useRef(false);

  loaded.current = isLoaded;

  const { loading } = useSelector((state) => state.mapReducer);

  useEffect(() => {
    //reset input value after filter
    if (!loading) {
      setPlaceValue(null);
    }
  }, [loading]);

  const fetch = useMemo(
    () =>
      debounce((request, callback) => {
        autocompleteService.current.getPlacePredictions(request, callback);
      }, 400),
    []
  );

  useEffect(() => {
    let active = true;
    if (!autocompleteService.current && window.google) {
      autocompleteService.current =
        new window.google.maps.places.AutocompleteService();
    }
    if (!autocompleteService.current) {
      return undefined;
    }

    if (mapSearch === "") {
      setOptions([]);
      return undefined;
    }

    fetch(
      { input: mapSearch, componentRestrictions: { country: "IL" } },
      (results) => {
        if (active) {
          let newOptions = [];

          if (results) {
            newOptions = [...newOptions, ...results];
          }

          setOptions(newOptions);
        }
      }
    );

    return () => {
      active = false;
    };
  }, [value, mapSearch, fetch]);

  const handleCityData = (data) => {
    var geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address: data.description }, function (results, status) {
      if (status === window.google.maps.GeocoderStatus.OK) {
        handleCitySearchClick(results);
      } else {
        alert("Can't find address: " + status);
      }
    });
  };

  return (
    <ClickAwayListener onClickAway={handleCloseFilter}>
      <Box

        width={"34px"}
        height={"34px"}
      >
        <Box display={"flex"} gap={"5px"} alignItems={"center"}>
          <Box
            bgcolor={"grey2.main"}
            borderRadius={"6.14px"}
            onClick={handleClick}
          >
            {activeMapTab === "mapFilter" ? (
              <img src={filterSvg} alt={"map"} />
            ) : (
              <IconButton disableRipple>
                <img src={mapFilterSvg} alt={"map"} />
              </IconButton>
            )}
          </Box>

          <Typography
            onClick={handleClick}
            whiteSpace={"pre"}
            variant="body2"
            color={activeMapTab === "mapFilter" ? "primary" : "grey.main"}
          >
            {translate("Filter Map")}
          </Typography>
        </Box>
        <Drawer
          anchor={"right"}
          open={open}
          onClose={() => handleCloseFilter()}
          onOpen={() => handleClick()}
          ModalProps={{
            slots: { backdrop: "div" },
            slotProps: {
              root: {
                //override the fixed position + the size of backdrop
                style: {
                  position: "absolute",
                  top: "unset",
                  bottom: "unset",
                  left: "unset",
                  right: "unset",
                },
              },
            },
          }}
        >
          <Box width={"465px"} p={2}>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Typography>{translate("Filter Map")}</Typography>
              <IconButton onClick={handleCloseFilter}>
                <Close fontSize="small" sx={{ fill: "#000" }} />
              </IconButton>
            </Box>

            {/* Map Search Section Start */}
            {/* <Box>
              <Box display={"flex"} alignItems={"center"}>
                <TextField
                  id="input-with-icon-textfield"
                  label=""
                  value={mapSearch}
                  onChange={(e) => setMapSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search fontSize="small" sx={{ fill: "#000" }} />
                      </InputAdornment>
                    ),
                    disableUnderline: true,
                  }}
                  fullWidth
                  variant="standard"
                />
                <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
                  <IconButton onClick={handleClickSetting}>
                    <Settings fontSize="small" sx={{ fill: "#000" }} />
                    <Popper
                      style={{ zIndex: 9999 }}
                      id={id}
                      open={openSetting}
                      anchorEl={anchorEl}
                    >
                      <Card>
                        <CardContent>
                          <Box
                            display={"flex"}
                            gap={"20px"}
                            flexDirection={"column"}
                          >
                            {searchSetting?.map((option) => (
                              <Box
                                display={"flex"}
                                gap={"30px"}
                                sx={{ cursor: "pointer" }}
                                justifyContent={"space-between"}
                                onClick={() => {
                                  setMapSearchType(option?.name);
                                }}
                              >
                                <Typography
                                  color={
                                    mapSearchType?.toLowerCase() ===
                                      option?.name?.toLowerCase()
                                      ? "success.main"
                                      : "grey4.main"
                                  }
                                >
                                  {option?.name}
                                </Typography>
                                {mapSearchType?.toLowerCase() ===
                                  option?.name?.toLowerCase() && (
                                    <Check color={"success"} />
                                  )}
                              </Box>
                            ))}
                          </Box>
                        </CardContent>
                      </Card>
                    </Popper>
                  </IconButton>
                </ClickAwayListener>

                <IconButton
                  onClick={() => {
                    setMapSearch("");
                    handleResetSearchMode();
                    setOptions([]);
                    setFilteredList([]);
                  }}
                >
                  <Close fontSize="small" sx={{ fill: "#000" }} />
                </IconButton>
              </Box>
              <Divider />
              {!!mapSearch.length && (
                <>
                  <MapSearch
                    filteredList={filteredList}
                    groubByData={groubByData}
                    handleCityData={handleCityData}
                    handleLocationClick={handleLocationClick}
                    mapSearchType={mapSearchType}
                    options={options}
                  />
                </>
              )}
            </Box>  */}
            {/* Map Search Section End */}

            <Divider />
            {mapSearch.length === 0 && (
              <Box>
                <Tabs
                  indicatorColor="white"
                  value={value}
                  onChange={handleChangeTab}
                  aria-label="basic tabs example"
                >
                  <StyledTab
                    label={
                      <Typography
                        textTransform={"capitalize"}
                        fontSize={"13px"}
                      >
                        {translate("Map Elements")}
                      </Typography>
                    }
                  />
                  <StyledTab
                    label={
                      <Typography
                        textTransform={"capitalize"}
                        fontSize={"13px"}
                      >
                        {translate("Vehicle Route")}
                      </Typography>
                    }
                  />
                  <StyledTab
                    label={
                      <Typography
                        textTransform={"capitalize"}
                        fontSize={"13px"}
                      >
                        {translate("Container Route")}
                      </Typography>
                    }
                  />
                  <StyledTab
                    label={
                      <Typography
                        textTransform={"capitalize"}
                        fontSize={"13px"}
                      >
                        {translate("Truck Weight")}
                      </Typography>
                    }
                  />
                </Tabs>
                <Divider />

                <TabPanel value={value} index={0}>
                  <VehicleList
                    newVechiles={newVechiles}
                    setNewVechiles={setNewVechiles}
                    setVechilesList={setVechilesList}
                    vechilesList={vechilesList}
                    containersList={containersList}
                    setContainersList={setContainersList}
                    setContainersMarkerList={setContainersMarkerList}
                    setContainersLiftsList={setContainersLiftsList}
                    containersLiftsList={containersLiftsList}
                    setZoom={setZoom}
                    containersMarkerList={containersMarkerList}

                  />
                </TabPanel>
                <TabPanel value={value} index={1}>
                  <VehicleRoute
                    vechilesList={vechilesList}
                    singleVehicleMode={singleVehicleMode}
                    handleVehicleClick={handleVehicleClick}
                    pins={pins}
                    setShowPins={setShowPins}
                    route={route}
                    setShowRoute={setShowRoute}
                    setZoom={setZoom}
                  />
                </TabPanel>
                <TabPanel value={value} index={2}>
                  <ContainerRoute
                    containersList={containersList}
                    setContainersList={setContainersList}
                    setContainersMarkerList={setContainersMarkerList}

                    containerPins={containerPins}
                    setShowContainerPins={setShowContainerPins}
                    setZoom={setZoom}
                    setContainersLiftsList={setContainersLiftsList}
                    containersLiftsList={containersLiftsList}
                  />
                </TabPanel>
                <TabPanel value={value} index={3}>
                  <TruckWeightTab
                    truckWeightList={truckWeightList}
                    setZoom={setZoom}
                  />
                </TabPanel>
              </Box>
            )}
          </Box>
        </Drawer>
      </Box>
    </ClickAwayListener>
  );
};

export const MapSearch = ({
  filteredList,
  groubByData,
  mapSearchType,
  handleLocationClick,
  options,
  handleCityData,
}) => {
  console.log("filteredList", filteredList, options);
  return (
    <>
      <Box
        display={"flex"}
        gap={"5px"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Box>
          <Typography sx={{ fontSize: "13px" }} color={"grey5.main"}>
            {filteredList?.length} {translate("Results")}
          </Typography>
          <Box
            width={"4px"}
            borderRadius={"50%"}
            height={"4px"}
            bgcolor={"grey5.main"}
          ></Box>
        </Box>

        {groubByData &&
          Object.keys(groubByData)
            ?.filter((el) => {
              if (mapSearchType?.toLowerCase() === "all") {
                return el;
              }
              return mapSearchType?.toLowerCase() === el.toLowerCase();
            })
            ?.map((key) => (
              <Typography
                sx={{ fontSize: "13px" }}
                textTransform="capitalize"
                color={"grey5.main"}
              >
                {key} &gt; {groubByData[key]?.length} item .
              </Typography>
            ))}
      </Box>

      <Box maxHeight={"82vh"} sx={{ overflowX: "auto" }}>
        {filteredList &&
          filteredList.map((data) => (
            <Box
              sx={{ cursor: "pointer" }}
              onClick={() => handleLocationClick(data)}
              p={"10px"}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box display={"flex"} alignItems={"center"} gap={"20px"}>
                <Box display={"flex"} gap={"14px"} alignItems={"center"}>
                  <RoomIcon sx={{ color: "grey1.main" }} />
                  <Typography>{data?.name}</Typography>
                </Box>
                <KeyboardArrowRight />
              </Box>

              <Typography sx={{ fontSize: "13px" }} color={"grey5.main"}>
                {data?.type ?? "google"}
              </Typography>
            </Box>
          ))}
      </Box>
      <Box maxHeight={"82vh"} sx={{ overflowX: "auto" }}>
        {options &&
          options.map((data) => (
            <Box
              sx={{ cursor: "pointer" }}
              onClick={() => handleCityData(data)}
              p={"10px"}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box display={"flex"} alignItems={"center"} gap={"20px"}>
                <Box display={"flex"} gap={"14px"} alignItems={"center"}>
                  <RoomIcon sx={{ color: "grey1.main" }} />
                  <Typography>{data?.description}</Typography>
                </Box>
                <KeyboardArrowRight />
              </Box>
              <Typography sx={{ fontSize: "13px" }} color={"grey5.main"}>
                {"google"}
              </Typography>
            </Box>
          ))}
      </Box>
    </>
  );
};
export const ContainerFilter = ({
  newVechiles,
  setNewVechiles,
  setVechilesList,
  vechilesList,
  isLoaded,
  handleCitySearchClick,
  containersList,
  setContainersList,
  setContainersMarkerList,
  activeMapTab,
  setActiveMapTab,
  setShowContainerPins,
  setZoom,
}) => {
  const dispatch = useDispatch();
  const { selectedCity } = useSelector((state) => state.mapReducer);

  const [open, setOpen] = useState(null);
  const [selectedStateCity, setStateSelectedCity] = useState([]);
  const [selectedStateVechile, setSelectedStateVechile] = useState([]);
  const [personName, setPersonName] = useState([]);
  const [mapSearch, setMapSearch] = useState("");

  useEffect(() => {
    if (selectedCity) {
      setStateSelectedCity(selectedCity);
    } else {
      setStateSelectedCity(selectedStateCity);
    }
  }, [selectedCity]);

  const handleClick = (event) => {
    setOpen((prev) => !prev);
    setShowContainerPins(true);
    setActiveMapTab(!open ? "container" : null);
  };

  const handleChange = (value, city = false) => {
    if (!city) {
      setSelectedStateVechile(value);
    } else {
      setStateSelectedCity(value);
    }
  };

  const handleCloseFilter = (event) => {
    if (event && event?.target?.localName === "body") {
      return;
    }

    setOpen(null);
  };

  const [value, setValue] = useState(0);

  const [anchorEl, setAnchorEl] = useState(null);
  const [mapSearchType, setMapSearchType] = useState("All");

  const openSetting = Boolean(anchorEl);
  const id = openSetting ? "simple-popper" : undefined;

  const searchSetting = [
    { name: "All", selected: true },
    { name: "City", selected: false },
    { name: "Address", selected: false },
    { name: "Zone", selected: false },
    { name: "Location", selected: false },
    { name: "Vehicle", selected: false },
    { name: "Container", selected: false },
  ];

  const [checked, setChecked] = useState(false);

  const handleChangeCollapse = () => {
    setChecked((prev) => !prev);
  };

  const [allList, setAllList] = useState([]);

  const [filteredList, setFilteredList] = useState([]);
  const [groubByData, setGroubByData] = useState([]);

  useEffect(() => {
    if (mapSearch && allList) {
      const data = allList?.filter((el) =>
        mapSearchType === "All"
          ? el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
          : mapSearchType.toLowerCase() === el?.type?.toLowerCase() &&
          el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
      );

      var debounce_fun = _.debounce(function () {
        setFilteredList(data);
        setGroubByData(groupBy(filteredList, "type"));
      }, 2000);

      debounce_fun();
    }
  }, [mapSearch, allList]);

  // useEffect(() => {
  //   if (!!filteredList.length) {
  //     const latLngValue = filteredList.filter(el => el?.lat && el?.lng) ?? []

  //     handleGetCity(latLngValue)
  //   } else {
  //     handleGetCity()
  //   }
  // }, [filteredList])

  const [placeValue, setPlaceValue] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState([]);
  const loaded = useRef(false);

  loaded.current = isLoaded;

  const { loading } = useSelector((state) => state.mapReducer);

  useEffect(() => {
    //reset input value after filter
    if (!loading) {
      setPlaceValue(null);
    }
  }, [loading]);

  const fetch = useMemo(
    () =>
      debounce((request, callback) => {
        autocompleteService.current.getPlacePredictions(request, callback);
      }, 400),
    []
  );

  useEffect(() => {
    let active = true;
    if (!autocompleteService.current && window.google) {
      autocompleteService.current =
        new window.google.maps.places.AutocompleteService();
    }
    if (!autocompleteService.current) {
      return undefined;
    }

    if (mapSearch === "") {
      setOptions([]);
      return undefined;
    }

    fetch(
      { input: mapSearch, componentRestrictions: { country: "IL" } },
      (results) => {
        if (active) {
          let newOptions = [];

          if (results) {
            newOptions = [...newOptions, ...results];
          }

          setOptions(newOptions);
        }
      }
    );

    return () => {
      active = false;
    };
  }, [value, mapSearch, fetch]);

  const handleCityData = (data) => {
    var geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address: data.description }, function (results, status) {
      if (status === window.google.maps.GeocoderStatus.OK) {
        handleCitySearchClick(results);
      } else {
        alert("Can't find address: " + status);
      }
    });
  };

  return (
    <ClickAwayListener onClickAway={handleCloseFilter}>
      <Box
        width={"34px"}
        height={"34px"}
        borderRadius={"6.14px"}
        sx={{
          border: "none",
        }}
      >
        <Box display={"flex"} gap={"5px"} alignItems={"center"}>
          <Box
            bgcolor={"grey2.main"}
            borderRadius={"6.14px"}
            onClick={handleClick}
          >
            {activeMapTab === "container" ? (
              <img src={containerSvg} alt={"map"} />
            ) : (
              <IconButton disableRipple>
                <img src={containerFilter} alt={"map"} />
              </IconButton>
            )}
          </Box>

          <Typography
            onClick={handleClick}
            whiteSpace={"pre"}
            variant="body2"
            color={activeMapTab === "container" ? "primary" : "grey.main"}
          >
            {translate("Container")}
          </Typography>
        </Box>

        <Drawer
          anchor={"right"}
          open={open}
          onClose={() => handleCloseFilter()}
          onOpen={() => handleClick()}
          ModalProps={{
            slots: { backdrop: "div" },
            slotProps: {
              root: {
                //override the fixed position + the size of backdrop
                style: {
                  position: "absolute",
                  top: "unset",
                  bottom: "unset",
                  left: "unset",
                  right: "unset",
                },
              },
            },
          }}
        >
          <Box width={"585px"} p={2}>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={"10px"}
                p={"10px 0"}
              >
                <img src={containerFilter} alt={"map"} />

                <Typography fontSize={"19px"} fontWeight={500}>
                  {translate("Containers")}
                </Typography>
              </Box>
              <IconButton onClick={handleCloseFilter}>
                <Close fontSize="small" sx={{ fill: "#000" }} />
              </IconButton>
            </Box>
            <Divider />
            <Box>
              <ContainerList
                newVechiles={newVechiles}
                setNewVechiles={setNewVechiles}
                setVechilesList={setVechilesList}
                vechilesList={vechilesList}
                containersList={containersList}
                setContainersList={setContainersList}
                setContainersMarkerList={setContainersMarkerList}
                setZoom={setZoom}
              />
            </Box>
          </Box>
        </Drawer>
      </Box>
    </ClickAwayListener>
  );
};
export const WorkplanFilter = ({
  newVechiles,
  setNewVechiles,
  setVechilesList,
  vechilesList,
  isLoaded,
  containersList,
  setContainersList,
  setContainersMarkerList,
  setActiveMapTab,
  activeMapTab,
  setZoom,
}) => {
  const dispatch = useDispatch();
  const { selectedCity } = useSelector((state) => state.mapReducer);

  // useEffect(() => {
  //   dispatch(onFetchWorkplanStart())
  //   dispatch(onFetchContainerStart())
  //   dispatch(onFetchVehicleStart())
  // }, [])

  const [open, setOpen] = useState(null);
  const [selectedStateCity, setStateSelectedCity] = useState([]);
  const [selectedStateVechile, setSelectedStateVechile] = useState([]);
  const [personName, setPersonName] = useState([]);
  const [mapSearch, setMapSearch] = useState("");

  useEffect(() => {
    if (selectedCity) {
      setStateSelectedCity(selectedCity);
    } else {
      setStateSelectedCity(selectedStateCity);
    }
  }, [selectedCity]);

  const handleClick = (event) => {
    setOpen((prev) => !prev);
    setActiveMapTab(!open ? "workplan" : null);
  };

  const handleCloseFilter = (event) => {
    if (event && event?.target?.localName === "body") {
      return;
    }
    setOpen(null);
  };

  const [value, setValue] = useState(0);

  const handleChangeTab = (event, newValue) => {
    setValue(newValue);
  };

  const [anchorEl, setAnchorEl] = useState(null);
  const [mapSearchType, setMapSearchType] = useState("All");

  const openSetting = Boolean(anchorEl);
  const id = openSetting ? "simple-popper" : undefined;

  const searchSetting = [
    { name: "All", selected: true },
    { name: "City", selected: false },
    { name: "Address", selected: false },
    { name: "Zone", selected: false },
    { name: "Location", selected: false },
    { name: "Vehicle", selected: false },
    { name: "Container", selected: false },
  ];

  const [checked, setChecked] = useState(false);

  const handleChangeCollapse = () => {
    setChecked((prev) => !prev);
  };

  const [allList, setAllList] = useState([]);

  const [filteredList, setFilteredList] = useState([]);
  const [groubByData, setGroubByData] = useState([]);

  useEffect(() => {
    if (mapSearch && allList) {
      const data = allList?.filter((el) =>
        mapSearchType === "All"
          ? el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
          : mapSearchType.toLowerCase() === el?.type?.toLowerCase() &&
          el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
      );

      var debounce_fun = _.debounce(function () {
        setFilteredList(data);
        setGroubByData(groupBy(filteredList, "type"));
      }, 2000);

      debounce_fun();
    }
  }, [mapSearch, allList]);

  // useEffect(() => {
  //   if (!!filteredList.length) {
  //     const latLngValue = filteredList.filter(el => el?.lat && el?.lng) ?? []

  //     handleGetCity(latLngValue)
  //   } else {
  //     handleGetCity()
  //   }
  // }, [filteredList])

  const [placeValue, setPlaceValue] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState([]);
  const loaded = useRef(false);

  loaded.current = isLoaded;

  const { loading } = useSelector((state) => state.mapReducer);

  useEffect(() => {
    //reset input value after filter
    if (!loading) {
      setPlaceValue(null);
    }
  }, [loading]);

  const fetch = useMemo(
    () =>
      debounce((request, callback) => {
        autocompleteService.current.getPlacePredictions(request, callback);
      }, 400),
    []
  );

  useEffect(() => {
    let active = true;
    if (!autocompleteService.current && window.google) {
      autocompleteService.current =
        new window.google.maps.places.AutocompleteService();
    }
    if (!autocompleteService.current) {
      return undefined;
    }

    if (mapSearch === "") {
      setOptions([]);
      return undefined;
    }

    fetch(
      { input: mapSearch, componentRestrictions: { country: "IL" } },
      (results) => {
        if (active) {
          let newOptions = [];

          if (results) {
            newOptions = [...newOptions, ...results];
          }

          setOptions(newOptions);
        }
      }
    );

    return () => {
      active = false;
    };
  }, [value, mapSearch, fetch]);

  return (
    <ClickAwayListener onClickAway={handleCloseFilter}>
      <Box
        width={"34px"}
        height={"34px"}
        borderRadius={"6.14px"}
        sx={{
          border: "none",
        }}
      >
        <Box display={"flex"} gap={"5px"} alignItems={"center"}>
          <Box
            bgcolor={"grey2.main"}
            borderRadius={"6.14px"}
            onClick={handleClick}
          >
            {activeMapTab === "workplan" ? (
              <img src={workplanSvg} alt={"map"} />
            ) : (
              <IconButton disableRipple>
                <img src={workplanFilter} alt={"map"} />
              </IconButton>
            )}
          </Box>

          <Typography
            onClick={handleClick}
            whiteSpace={"pre"}
            variant="body2"
            color={activeMapTab === "workplan" ? "primary" : "grey.main"}
          >
            {translate("Workplan")}
          </Typography>
        </Box>

        <Drawer
          anchor={"right"}
          open={open}
          onClose={() => handleCloseFilter()}
          onOpen={() => handleClick()}
          ModalProps={{
            slots: { backdrop: "div" },
            slotProps: {
              root: {
                //override the fixed position + the size of backdrop
                style: {
                  position: "absolute",
                  top: "unset",
                  bottom: "unset",
                  left: "unset",
                  right: "unset",
                },
              },
            },
          }}
        >
          <Box width={"585px"} p={2}>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box display={"flex"} alignItems={"center"} gap={"10px"}>
                <img src={workplanFilter} alt={"map"} />

                <Typography fontSize={"19px"} fontWeight={500}>
                  {translate("Workplan List")}
                </Typography>
              </Box>
              <IconButton onClick={handleCloseFilter}>
                <Close fontSize="small" sx={{ fill: "#000" }} />
              </IconButton>
            </Box>

            <Divider />
            <Box>
              <WorkplanList
                newVechiles={newVechiles}
                setNewVechiles={setNewVechiles}
                setVechilesList={setVechilesList}
                vechilesList={vechilesList}
                containersList={containersList}
                setContainersList={setContainersList}
                setContainersMarkerList={setContainersMarkerList}
                setZoom={setZoom}
              />
            </Box>
          </Box>
        </Drawer>
      </Box>
    </ClickAwayListener>
  );
};
export const TruckWeight = ({
  setTruckWeightList,
  truckWeightList,
  isLoaded,
  setActiveMapTab,
  activeMapTab,
  setZoom,
}) => {
  const dispatch = useDispatch();
  const { selectedCity, containers } = useSelector((state) => state.mapReducer);

  // useEffect(() => {
  //   if (!!containers.length) {

  //     dispatch(onFetchContainerStart())
  //   }
  //   dispatch(onFetchWorkplanStart())
  //   dispatch(onFetchVehicleStart())
  //   dispatch(onFetchTruckWeight())
  // }, [containers])

  const [open, setOpen] = useState(null);
  const [selectedStateCity, setStateSelectedCity] = useState([]);
  const [selectedStateVechile, setSelectedStateVechile] = useState([]);
  const [personName, setPersonName] = useState([]);
  const [mapSearch, setMapSearch] = useState("");

  useEffect(() => {
    if (selectedCity) {
      setStateSelectedCity(selectedCity);
    } else {
      setStateSelectedCity(selectedStateCity);
    }
  }, [selectedCity]);

  const handleClick = (event) => {

    setOpen((prev) => !prev);
    setActiveMapTab(!open ? "truck" : null);
  };

  const handleCloseFilter = (event) => {
    if (event && event?.target?.localName === "body") {
      return;
    }
    setOpen(null);
  };

  const [value, setValue] = useState(0);

  const handleChangeTab = (event, newValue) => {
    setValue(newValue);
  };

  const [anchorEl, setAnchorEl] = useState(null);
  const [mapSearchType, setMapSearchType] = useState("All");

  const openSetting = Boolean(anchorEl);
  const id = openSetting ? "simple-popper" : undefined;

  const searchSetting = [
    { name: "All", selected: true },
    { name: "City", selected: false },
    { name: "Address", selected: false },
    { name: "Zone", selected: false },
    { name: "Location", selected: false },
    { name: "Vehicle", selected: false },
    { name: "Container", selected: false },
  ];

  const [checked, setChecked] = useState(false);

  const handleChangeCollapse = () => {
    setChecked((prev) => !prev);
  };

  const [allList, setAllList] = useState([]);

  const [filteredList, setFilteredList] = useState([]);
  const [groubByData, setGroubByData] = useState([]);

  useEffect(() => {
    if (mapSearch && allList) {
      const data = allList?.filter((el) =>
        mapSearchType === "All"
          ? el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
          : mapSearchType.toLowerCase() === el?.type?.toLowerCase() &&
          el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
      );

      var debounce_fun = _.debounce(function () {
        setFilteredList(data);
        setGroubByData(groupBy(filteredList, "type"));
      }, 2000);

      debounce_fun();
    }
  }, [mapSearch, allList]);

  // useEffect(() => {
  //   if (!!filteredList.length) {
  //     const latLngValue = filteredList.filter(el => el?.lat && el?.lng) ?? []

  //     handleGetCity(latLngValue)
  //   } else {
  //     handleGetCity()
  //   }
  // }, [filteredList])

  const [placeValue, setPlaceValue] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState([]);
  const loaded = useRef(false);

  loaded.current = isLoaded;

  const { loading } = useSelector((state) => state.mapReducer);

  useEffect(() => {
    //reset input value after filter
    if (!loading) {
      setPlaceValue(null);
    }
  }, [loading]);

  const fetch = useMemo(
    () =>
      debounce((request, callback) => {
        autocompleteService.current.getPlacePredictions(request, callback);
      }, 400),
    []
  );

  useEffect(() => {
    let active = true;
    if (!autocompleteService.current && window.google) {
      autocompleteService.current =
        new window.google.maps.places.AutocompleteService();
    }
    if (!autocompleteService.current) {
      return undefined;
    }

    if (mapSearch === "") {
      setOptions(value ? [value] : []);
      return undefined;
    }

    fetch(
      { input: mapSearch, componentRestrictions: { country: "IL" } },
      (results) => {
        if (active) {
          let newOptions = [];

          if (value) {
            newOptions = [value];
          }

          if (results) {
            newOptions = [...newOptions, ...results];
          }

          setOptions(newOptions);
        }
      }
    );

    return () => {
      active = false;
    };
  }, [value, mapSearch, fetch]);

  return (
    <ClickAwayListener onClickAway={handleCloseFilter}>
      <Box
        width={"34px"}
        height={"34px"}
        borderRadius={"6.14px"}
        sx={{
          border: "none",
        }}
      >
        <Box display={"flex"} gap={"5px"} alignItems={"center"}>
          <Box
            bgcolor={"grey2.main"}
            borderRadius={"6.14px"}
            onClick={handleClick}
          >
            {activeMapTab === "truck" ? (
              <img src={truckSvg} alt={"map"} />
            ) : (
              <IconButton disableRipple>
                <img src={dumpTruck} alt={"map"} />
              </IconButton>
            )}
          </Box>

          <Typography
            onClick={handleClick}
            whiteSpace={"pre"}
            variant="body2"
            color={activeMapTab === "truck" ? "primary" : "grey.main"}
          >
            {translate("Truck Weight")}
          </Typography>
        </Box>

        <Drawer
          anchor={"right"}
          open={open}
          onClose={() => handleCloseFilter()}
          onOpen={() => handleClick()}
          ModalProps={{
            slots: { backdrop: "div" },
            slotProps: {
              root: {
                //override the fixed position + the size of backdrop
                style: {
                  position: "absolute",
                  top: "unset",
                  bottom: "unset",
                  left: "unset",
                  right: "unset",
                },
              },
            },
          }}
        >
          <Box width={"585px"} p={2}>
            <Box
              display={"flex"}
              alignItems={"center"}
              justifyContent={"space-between"}
            >
              <Box
                display={"flex"}
                alignItems={"center"}
                gap={"10px"}
                p={"10px 0"}
              >
                <img src={dumpTruck} alt={"map"} />

                <Typography fontSize={"19px"} fontWeight={500}>
                  {" "}
                  {translate("Truck Weight")}
                </Typography>
              </Box>
              <IconButton onClick={handleCloseFilter}>
                <Close fontSize="small" sx={{ fill: "#000" }} />
              </IconButton>
            </Box>

            <Divider />
            <Box>
              <TruckWeightList
                setTruckWeightList={setTruckWeightList}
                truckWeightList={truckWeightList}
                isLoaded={isLoaded}
                setZoom={setZoom}
              />
            </Box>
          </Box>
        </Drawer>
      </Box>
    </ClickAwayListener>
  );
};

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: "4px" }}>{children}</Box>}
    </div>
  );
}
