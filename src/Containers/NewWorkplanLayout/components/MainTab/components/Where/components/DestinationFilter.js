import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import {
  default as Close,
  default as CloseIcon,
} from "@mui/icons-material/Close";
import DirectionsCarFilledIcon from "@mui/icons-material/DirectionsCarFilled";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import DoneIcon from "@mui/icons-material/Done";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import SearchIcon from "@mui/icons-material/Search";
import { Tooltip } from "@mui/material";
import {
  Button,
  Grid,
  IconButton,
  InputAdornment,
  Typography as MuiTypography,
  TextField,
  styled,
  FormControl,
  Select,
  OutlinedInput,
  Checkbox,
  ListItemText,
  MenuItem,
} from "@mui/material";
import { Box } from "@mui/system";
import { isEmpty } from "lodash";
import moment from "moment";
import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import {
  favoriteDashboard,
  favoriteDashboardDelete,
  onSelectFavorite,
  resetFilterAndFilter,
  setFilterTabValue,
} from "../../../../../../../Redux/Action/filterAction";
import darkBar from "../../../../../../../assets/images/darkBar.svg";
import darkCharger from "../../../../../../../assets/images/darkCharger.svg";
import successCharger from "../../../../../../../assets/images/successCharger.svg";
import sucessBar from "../../../../../../../assets/images/sucessBar.svg";
import { translate } from "../../../../../../../helpers/common";
import { AccessTime } from "@mui/icons-material";
import { toast } from "react-toastify";
import { ContainedButton } from "@/Components/Buttons";
import {
  filterVehicles,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { getSiteList } from "@/Redux/Action/siteAction";
import { getRegionList } from "@/Redux/Action/regionAction";
import { getAllContainers } from "@/API/Container/Container";
import { GET_ALL_CONTAINER_SUCCESS } from "@/Redux/Action/types";
import { getAllCities } from "@/Redux/Action/cityAction";
import { getZoneList } from "@/Redux/Action/zoneAction";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const StyledCheckbox = styled((props) => {
  const { isActive, ...other } = props;
  return <Checkbox {...other} />;
})(({ theme, isActive }) => ({
  borderRadius: "4px",
  "&>svg": {
    color: isActive ? theme.palette.success.main : theme.palette.grey.main,
  },
}));

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open, expand }) => ({
  fontSize: "15px",
  fontWeight: 400,
  lineHeight: "22.5px",
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "14px",
  fontWeight: 600,
  lineHeight: "36px",
}));
const Typography5 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "11px",
  fontWeight: 400,
  lineHeight: "21.45px",
  color: active ? theme.palette.success.main : "#B5B5C3",
}));

const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== "active",
})(({ theme, active }) => ({
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "18.75px",
}));
function DestinationFilter({
  selectedCity,
  selectedZone,
  selectedVechile,
  setSelectedCity,
  setSelectedZone,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion,
  setSelectedVechile,
  selectedLocation,
  setSelectedLocation,
  setActiveTab,
  setExpand,
  enableEdit,
  handleFilter,
}) {
  console.log("selectedCity", selectedCity);
  const dispatch = useDispatch();
  const [searchCity, setSearchCity] = useState("");
  const [searchZone, setSearchZone] = useState("");
  const [searchVechile, setSearchVechile] = useState("");
  const [searchRegion, setSearchRegion] = useState("");
  const [searchSite, setSearchSite] = useState("");
  const { previewMode } = useSelector((state) => state.workplanReducer);

  const [prevSelectedCity, setPrevSelectedCity] = useState(selectedCity || []);
  const [prevSelectedLocation, setPrevSelectedLocation] = useState(
    selectedLocation || []
  );
  const [prevSelectedZone] = useState(selectedZone || []);
  const [prevSelectedSite] = useState(stateSelectedSite || []);
  const [prevSelectedRegion] = useState(stateSelectedRegion || []);

  const hasChange = () => {
    return (
      selectedCity.join(",") !== prevSelectedCity.join(",") ||
      selectedLocation.join(",") !== prevSelectedLocation.join(",") ||
      selectedZone.join(",") !== prevSelectedZone.join(",") ||
      stateSelectedSite.join(",") !== prevSelectedSite.join(",") ||
      stateSelectedRegion.join(",") !== prevSelectedRegion.join(",")
    );
  };
  const { destinations, zones, locations, favoriteList } = useSelector(
    (state) => state.filterReducer
  );

  const { allSite } = useSelector((state) => state.siteReducer);
  const { allRegion } = useSelector((state) => state.regionReducer);
  const { allCity } = useSelector((state) => state.cityReducer);
  const { allZone } = useSelector((state) => state.zoneReducer);
  console.log("locationss", locations);

  const handleSelectAll = (name, value) => {
    console.log(
      "hello",
      name,
      value,
      value?.filter((el) =>
        el?.toLowerCase().includes(searchCity.toLowerCase())
      )
    );

    if (name.toLowerCase().includes("city")) {
      setSelectedCity(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchCity.toLowerCase())
        )
      );
    } else if (name.toLowerCase().includes("zone")) {
      setSelectedZone(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchZone.toLowerCase())
        )
      );
    } else if (name.toLowerCase().includes("region")) {
      setSelectedRegion(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchRegion.toLowerCase())
        )
      );
    } else if (name.toLowerCase().includes("site")) {
      setSelectedSite(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchSite.toLowerCase())
        )
      );
    } else {
      setSelectedLocation(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchVechile.toLowerCase())
        )
      );
    }
  };

  const [favoriteMode, setFavoriteMode] = useState(false);

  useEffect(() => {
    if (!isEmpty(favoriteList)) {
      setFavoriteMode(true);
    }
  }, [favoriteList]);
  console.log("has", hasChange());
  useEffect(() => {
    dispatch(getSiteList());
    dispatch(getRegionList());
    dispatch(getAllCities());
    dispatch(getZoneList());
  }, []);

  const handleClickNext = () => {
    console.log(
      "datacheck city, zone, region,site",
      selectedCity,
      selectedZone,
      stateSelectedRegion,
      stateSelectedSite
    );
    dispatch(
      setWorkplanAllFilter({
        selectedCity: selectedCity,
        selectedZone: selectedZone,
        selectedLocation: selectedLocation,
        selectedRegion: stateSelectedRegion,
        selectedSite: stateSelectedSite,
      })
    );
    dispatch(filterVehicles());
    getAllContainers(
      1,
      99999999999,
      null,
      null,
      null,
      null,
      null,
      allSite?.results
        ?.filter((el) => stateSelectedSite?.includes(el?.name))
        ?.map((el) => el?.id),
      allRegion?.results
        ?.filter((el) => stateSelectedRegion?.includes(el?.name))
        ?.map((el) => el?.id),
      allCity?.results
        ?.filter((el) => selectedCity?.includes(el?.name))
        ?.map((el) => el?.id),
      allZone?.results
        ?.filter((el) => selectedZone?.includes(el?.name))
        ?.map((el) => el?.id)
    )
      .then((response) => {
        dispatch({
          type: GET_ALL_CONTAINER_SUCCESS,
          payload: response?.data?.results,
        });
      })
      .catch((error) => {
        toast.error("Something went wrong, please try again");
      });
    if (previewMode) {
      setExpand(false);
    } else {
      setActiveTab("when");
    }
  };

  console.log("selectedd", destinations, zones, allRegion);

  return (
    <>
      <Grid
        container
        spacing={1}
        sx={{
          flexWrap: "nowrap",
        }}
      >
        {localStorage.getItem("language") === "he" ? (
          <Fragment>
            <Grid item xs={3} sx={{ paddingRight: "15px" }}>
              <SiteSection
                selectedVechile={stateSelectedSite}
                vechiles={allSite?.results?.map((el) => el?.name)}
                searchVechile={searchSite}
                setSelectedVechile={setSelectedSite}
                handleSelectAll={handleSelectAll}
                setSearchVechile={setSearchSite}
              />
              <Box pt={"26px"} textAlign={"end"}>
                <Button
                  onClick={() => {
                    setFavoriteMode(!favoriteMode);
                  }}
                  endIcon={<ArrowForwardIosIcon sx={{ fill: "#000" }} />}
                >
                  <Typography5 sx={{ color: "#717171" }}>
                    {translate("Favorite_list")}
                  </Typography5>
                </Button>
              </Box>
            </Grid>

            <Grid item xs={3}>
              <RegionSection
                selectedVechile={stateSelectedRegion}
                vechiles={allRegion?.results?.map((el) => el?.name)}
                searchVechile={searchRegion}
                setSelectedVechile={setSelectedRegion}
                handleSelectAll={handleSelectAll}
                setSearchVechile={setSearchRegion}
              />
            </Grid>
            <Grid item xs={3}>
              <ZoneSection
                selectedZone={selectedZone}
                zones={allZone?.results?.map((el) => el?.name)}
                searchZone={searchZone}
                setSelectedZone={setSelectedZone}
                handleSelectAll={handleSelectAll}
                setSearchZone={setSearchZone}
              />
            </Grid>
            <Grid item xs={3}>
              <CitySection
                selectedCity={selectedCity}
                destinations={allCity?.results?.map((el) => el?.name)}
                searchCity={searchCity}
                setSearchCity={setSearchCity}
                handleSelectAll={handleSelectAll}
                setSelectedCity={setSelectedCity}
              />
            </Grid>
          </Fragment>
        ) : (
          <Fragment>
            <Box
              item
              sx={{
                width: "390px",
                paddingLeft: "15px",
              }}
            >
              <CitySection
                selectedCity={selectedCity}
                destinations={allCity?.results?.map((el) => el?.name)}
                searchCity={searchCity}
                setSearchCity={setSearchCity}
                handleSelectAll={handleSelectAll}
                setSelectedCity={setSelectedCity}
              />
            </Box>
            <Box
              item
              sx={{
                width: "303px",

                paddingLeft: "32px",
              }}
            >
              <ZoneSection
                selectedZone={selectedZone}
                zones={allZone?.results?.map((el) => el?.name)}
                searchZone={searchZone}
                setSelectedZone={setSelectedZone}
                handleSelectAll={handleSelectAll}
                setSearchZone={setSearchZone}
              />
            </Box>
            <Box item sx={{ width: "328px", paddingLeft: "32px" }}>
              <RegionSection
                selectedVechile={stateSelectedRegion}
                vechiles={allRegion?.results?.map((el) => el?.name)}
                searchVechile={searchRegion}
                setSelectedVechile={setSelectedRegion}
                handleSelectAll={handleSelectAll}
                setSearchVechile={setSearchRegion}
              />
            </Box>
            <Box item sx={{ width: "328px", paddingLeft: "32px" }}>
              <SiteSection
                selectedVechile={stateSelectedSite}
                vechiles={allSite?.results?.map((el) => el?.name)}
                searchVechile={searchSite}
                setSelectedVechile={setSelectedSite}
                handleSelectAll={handleSelectAll}
                setSearchVechile={setSearchSite}
              />
            </Box>
          </Fragment>
        )}
      </Grid>

      <ContainedButton
        disabled={
          previewMode
            ? hasChange()
              ? false
              : true
            : (selectedCity && selectedCity.length > 0) ||
              (selectedLocation && selectedLocation.length > 0) ||
              (selectedZone && selectedZone.length > 0) ||
              (stateSelectedRegion && stateSelectedRegion.length > 0) ||
              (stateSelectedSite && stateSelectedSite.length > 0)
            ? false
            : true
        }
        onClick={() => {
          handleClickNext();
        }}
      >
        {previewMode ? translate("Save Edits") : translate("Next Step")}
      </ContainedButton>
    </>
  );
}
const FavoriteSection = () => {
  const dispatch = useDispatch();
  const router = useLocation();
  const { favoriteList, favorite: selectedFavorite } = useSelector(
    (state) => state.filterReducer
  );

  const filteredFavoriteList = favoriteList;

  const getValueFromQueryString = (query, value) => {
    const urlParams = new URLSearchParams(query);
    const myParam = urlParams.get(value);

    return myParam ?? "";
  };
  const formatMomentDate = (query, searchValue, format) => {
    const urlParams = new URLSearchParams(query);
    const myParam = urlParams.get(searchValue);
    const date = getValueFromQueryString(query, searchValue);
    return date ? moment(date).format(format ?? "YYYY MM DD") : "";
  };
  const handleDelete = (favorite) => {
    dispatch(favoriteDashboardDelete(favorite?.id));
  };
  const selectFavorite = (favorite) => {
    if (selectedFavorite && selectedFavorite?.id === favorite?.id) {
      dispatch(resetFilterAndFilter());
      dispatch(setFilterTabValue(0));
    } else {
      dispatch(onSelectFavorite(favorite?.id, router));
    }
  };
  const checkIfSelected = (favorite) => {
    return favorite?.id === selectedFavorite?.id;
  };
  const returnLength = (favorite, fieldName, name) => {
    return (
      favorite?.type === "filter" &&
      getValueFromQueryString(favorite.value, name) &&
      `(${
        getValueFromQueryString(favorite.value, name).split(":").length
      }) ${name}`
    );
  };

  const names = [
    { value: "daily", name: "Emaily every day" },
    { value: "weekly", name: "Emaily every week" },
    { value: "monthly", name: "Emaily every month" },
  ];
  return (
    <Fragment>
      <FavoriteHeader favoriteList={filteredFavoriteList} />
      <Box
        display="flex"
        flexDirection={"column"}
        gap={"24px"}
        sx={{
          height: "348px",
          overflow: "auto",
        }}
      >
        {filteredFavoriteList &&
          filteredFavoriteList.map((favorite) => (
            <FavoriteList
              dispatch={dispatch}
              favorite={favorite}
              checkIfSelected={checkIfSelected}
              selectFavorite={selectFavorite}
              handleDelete={handleDelete}
              getValueFromQueryString={getValueFromQueryString}
              formatMomentDate={formatMomentDate}
              returnLength={returnLength}
              names={names}
            />
          ))}
      </Box>
    </Fragment>
  );
};

const FavoriteList = ({
  dispatch,
  favorite,
  checkIfSelected,
  selectFavorite,
  handleDelete,
  getValueFromQueryString,
  formatMomentDate,
  returnLength,
  names,
}) => {
  const [schedule, setSchedule] = React.useState("Schedule to email");
  useEffect(() => {
    if (favorite?.schedule_time) {
      const selected = names.find(
        (el) => el?.value === favorite?.schedule_time
      );
      setSchedule(selected ? selected?.name : "Schedule to email");
    } else {
      setSchedule("Schedule to email");
    }
  }, [favorite?.schedule_time]);

  const handleChange = (event, favorite) => {
    const {
      target: { value },
    } = event;
    if (schedule === value) {
      setSchedule("Schedule to email");
      dispatch(
        favoriteDashboard(
          {
            name: favorite?.name,
            type: "filter",
            schedule_time: "none",
            update: true,
            id: favorite?.id,
            is_enable: false,
          },
          successMessage
        )
      );
    } else {
      setSchedule(value);
      console.log(favorite, {
        name: favorite?.name,
        type: "filter",
        schedule_time: value,
        update: true,
        id: favorite?.id,
      });
      const selected = names.find((el) => el?.name === value);
      console.log("selected", selected);
      dispatch(
        favoriteDashboard(
          {
            name: favorite?.name,
            type: "filter",
            schedule_time: selected?.value,
            update: true,
            id: favorite?.id,
            is_enable: true,
          },
          successMessage
        )
      );
    }
  };
  const successMessage = () => {
    toast.success("Filter scheduled successfully");
  };
  return (
    <Box
      display="flex"
      alignItems={"center"}
      justifyContent={"space-between"}
      key={favorite?.id}
    >
      <Box display="flex" alignItems={"center"} gap={"12px"}>
        <Box
          display="flex"
          justifyContent={"center"}
          alignItems="center"
          width="48px"
          borderRadius={"12px"}
          height="48px"
          bgcolor="#F8F8F8"
          sx={{
            border: "1px solid",
            borderColor: checkIfSelected(favorite)
              ? "success.main"
              : "grey.main",
            cursor: "pointer",
          }}
          onClick={() => selectFavorite(favorite)}
        >
          <img
            src={
              checkIfSelected(favorite)
                ? favorite?.type === "dashboard"
                  ? sucessBar
                  : successCharger
                : favorite?.type === "dashboard"
                ? darkBar
                : darkCharger
            }
            sx={{
              color: checkIfSelected(favorite) ? "success.main" : "black",
              width: "90px",
              height: "40px",
            }}
            alt="favImg"
          />
        </Box>
        <Box display={"flex"} flexDirection={"column"}>
          <Box display={"flex"} alignItems={"center"} gap="4px">
            <Box
              onClick={() => selectFavorite(favorite)}
              sx={{ cursor: "pointer" }}
            >
              <Typography4
                color={checkIfSelected(favorite) ? "success.main" : "black"}
              >
                {favorite?.name}{" "}
              </Typography4>
            </Box>
            <IconButton
              disableRipple
              sx={{ padding: 0 }}
              onClick={() => handleDelete(favorite)}
            >
              <Close
                fontSize="small"
                sx={{
                  fill: "black",
                  width: "14px",
                  height: "14px",
                  position: "relative",
                  bottom: "4px",
                }}
              />
            </IconButton>
          </Box>
          <Typography4
            sx={{ fontSize: "12px", fontWeight: "500" }}
            color={"grey1.main"}
          >
            {favorite?.type === "filter" &&
            getValueFromQueryString(favorite.value, "isDynamicDate") === "true"
              ? `${getValueFromQueryString(
                  favorite.value,
                  "selectedDateName"
                )} `
              : `${formatMomentDate(
                  favorite.value,
                  "dateFrom",
                  "D MMM"
                )}-${formatMomentDate(favorite.value, "dateTo", "D MMM")}. `}
            {favorite?.type === "filter" &&
              getValueFromQueryString(favorite.value, "selectedCity") &&
              `(${
                getValueFromQueryString(favorite.value, "selectedCity").split(
                  ":"
                ).length
              }) city`}
            {returnLength(favorite, "selectedCity", "city")}
            {returnLength(favorite, "selectedVechile", "vehicle")}
            {favorite?.type === "dashboard" && favorite?.name}
          </Typography4>
        </Box>
      </Box>
      <FormControl sx={{ m: 1, width: 200 }}>
        <Select
          labelId="demo-multiple-checkbox-label"
          id="demo-multiple-checkbox"
          value={schedule ?? "Schedule to email"}
          onChange={(e) => handleChange(e, favorite)}
          input={
            <OutlinedInput
              style={{
                color: schedule === "Schedule to email" ? "#B5B5C3" : "black",
                fontSize: "12px",
              }}
              startAdornment={
                <InputAdornment position="start">
                  <AccessTime fontSize="small" />
                </InputAdornment>
              }
            />
          }
          renderValue={(selected) => {
            return selected;
          }}
          MenuProps={MenuProps}
        >
          {names.map((name) => (
            <MenuItem
              onClick={() => {
                if (schedule === name?.name) {
                  setSchedule("Schedule to email");
                  dispatch(
                    favoriteDashboard(
                      {
                        name: favorite?.name,
                        type: "filter",
                        schedule_time: "none",
                        update: true,
                        id: favorite?.id,
                        is_enable: false,
                      },
                      successMessage
                    )
                  );
                }
              }}
              key={name?.name}
              value={name?.name}
            >
              <ListItemText
                primary={
                  <Typography fontSize={"14px"}>{name?.name}</Typography>
                }
              />
              <StyledCheckbox
                disabled={false}
                isActive={name?.value}
                checked={schedule === name?.name}
              />
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

const FavoriteHeader = ({ favoriteList }) => {
  return (
    <Box
      display={"flex"}
      alignItems="center"
      width={"100%"}
      pb={"20px"}
      gap={"21px"}
    >
      <Typography3>
        {translate("Your Favorites")}{" "}
        {favoriteList && !!favoriteList.length
          ? `(${favoriteList.length})`
          : ""}
      </Typography3>
    </Box>
  );
};
const CitySection = ({
  selectedCity,
  destinations,
  searchCity,
  setSearchCity,
  handleSelectAll,
  setSelectedCity,
}) => {
  console.log("selectedCity", selectedCity);
  return (
    <Fragment>
      <DestinationHeader
        selected={selectedCity}
        options={destinations}
        flexDirection={"column"}
        value={searchCity}
        setValue={setSearchCity}
        header={"Select City"}
        buttonText={translate("Select_All")}
        handleSelectAll={handleSelectAll}
      />
      <Box sx={{ borderRight: "1px solid #EBEBEB" }}>
        <Grid
          sx={{
            marginTop: "13px",
            height: "240px",
            overflow: "auto",
            paddingRight: "12px",

            "&::-webkit-scrollbar": {
              width: "4px",
              height: "54px",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "#B5B5C3",
              borderRadius: "5px",
            },
          }}
          container
          spacing={1}
        >
          {destinations
            ?.filter((el) =>
              el?.toLowerCase().includes(searchCity.toLowerCase())
            )
            .map((item) => (
              <Grid
                key={item}
                item
                xs={4}
                sx={{ cursor: "pointer" }}
                style={{ paddingTop: "0" }}
              >
                <Box
                  display="flex"
                  justifyContent={"center"}
                  alignItems="center"
                  width="94px"
                  borderRadius={"8px"}
                  height="94px"
                  bgcolor="#F8F8F8"
                  position="relative"
                  margin={"0rem auto"}
                  sx={{
                    border: selectedCity.includes(item) ? "1px solid" : "none",
                    borderColor: selectedCity.includes(item)
                      ? "success.main"
                      : "none",
                  }}
                  onClick={() => {
                    if (selectedCity.includes(item)) {
                      setSelectedCity(
                        selectedCity.filter((name) => name !== item)
                      );
                    } else {
                      setSelectedCity([...selectedCity, item]);
                    }
                  }}
                >
                  <Typography3
                    color={
                      selectedCity?.includes(item) ? "success.main" : "black"
                    }
                    variant="body1"
                    sx={{ fontSize: "24px" }}
                  >
                    {item.slice(0, 2).toUpperCase()}
                  </Typography3>
                  {selectedCity?.includes(item) && (
                    <CheckCircleIcon
                      sx={{
                        color: "success.main",
                        position: "absolute",
                        bottom: "6px",
                        right: "4px",
                      }}
                    />
                  )}
                  {selectedCity?.includes(item) && (
                    <IconButton
                      sx={{
                        position: "absolute",
                        top: "2px",
                        right: "2px",
                        bgcolor: "#E6E6E6",
                      }}
                    >
                      <CloseIcon
                        sx={{
                          color: "text.primary",
                          fontSize: "12px",
                        }}
                      />
                    </IconButton>
                  )}
                </Box>
                <Typography
                  color={
                    selectedCity?.includes(item) ? "success.main" : "black"
                  }
                  sx={{
                    fontSize: "12px",
                    maxWidth: "97px",
                    paddingLeft: "10px",
                    marginBottom: "14px",
                  }}
                >
                  {item}
                </Typography>
              </Grid>
            ))}
        </Grid>
      </Box>
      <Box>
        <Tooltip title={selectedCity?.join(",")}>
          <Typography5
            sx={{
              color: "#717171",
              fontSize: "14px",
              margin: "1rem 0",
              padding: "15px 0 14px",
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "normal",
            }}
          >
            {selectedCity?.length} {translate("City selected")} :{" "}
            {selectedCity?.slice(0, 2).join(",")}
            {selectedCity?.length > 2 && "..."}
          </Typography5>
        </Tooltip>
      </Box>
    </Fragment>
  );
};
const ZoneSection = ({
  selectedZone,
  zones,
  searchZone,
  setSelectedZone,
  handleSelectAll,
  setSearchZone,
}) => {
  return (
    <Fragment>
      <DestinationHeader
        value={searchZone}
        setValue={setSearchZone}
        flexDirection={"column"}
        header={"Select Zone"}
        buttonText={"Select_All"}
        handleSelectAll={handleSelectAll}
        selected={selectedZone}
        options={zones}
      />
      <Box sx={{ paddingRight: "12px", borderRight: "1px solid #EBEBEB" }}>
        <Box
          sx={{
            marginTop: "12px",
            height: "240px",
            overflow: "auto",
            "&::-webkit-scrollbar": {
              width: "4px",
              height: "54px",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "#B5B5C3",
              borderRadius: "5px",
            },
          }}
          display={"flex"}
          flexDirection={"column"}
          gap={"16px"}
        >
          {zones
            ?.filter((el) =>
              el?.toLowerCase().includes(searchZone.toLowerCase())
            )
            .map((item) => (
              <Box
                sx={{ cursor: "pointer" }}
                style={{ paddingTop: "0" }}
                onClick={() => {
                  if (selectedZone.includes(item)) {
                    setSelectedZone(
                      selectedZone.filter((name) => name !== item)
                    );
                  } else {
                    setSelectedZone([...selectedZone, item]);
                  }
                }}
              >
                <Box
                  display="flex"
                  alignItems={"center"}
                  justifyContent={
                    localStorage.getItem("language") === "he" ? "end" : "start"
                  }
                  flexDirection={
                    localStorage.getItem("language") === "he"
                      ? "row-reverse"
                      : "row"
                  }
                  gap={"12px"}
                >
                  <Box
                    display="flex"
                    justifyContent={"center"}
                    alignItems="center"
                    width="48px"
                    borderRadius={"12px"}
                    height="48px"
                    bgcolor="#F8F8F8"
                    sx={{
                      border: selectedZone?.includes(item)
                        ? "1px solid"
                        : "none",
                      borderColor: selectedZone?.includes(item)
                        ? "success.main"
                        : "none",
                    }}
                  >
                    <FmdGoodIcon
                      sx={{
                        color: selectedZone?.includes(item)
                          ? "success.main"
                          : "black",
                        width: "18px",
                        height: "18px",
                      }}
                    />
                  </Box>
                  <Typography4
                    color={
                      selectedZone?.includes(item)
                        ? "success.main"
                        : "text.primary.main"
                    }
                    sx={{ fontSize: "16px" }}
                  >
                    {item}
                  </Typography4>
                  {selectedZone?.includes(item) && (
                    <IconButton>
                      <DoneIcon sx={{ color: "success.main" }} />
                    </IconButton>
                  )}
                  {selectedZone?.includes(item) && (
                    <IconButton
                      sx={{
                        margin:
                          localStorage.getItem("language") === "he"
                            ? "0"
                            : "0 auto",
                      }}
                    >
                      <CloseIcon sx={{ width: "12px", height: "12px" }} />
                    </IconButton>
                  )}
                </Box>
              </Box>
            ))}
        </Box>
      </Box>
      <Box>
        <Tooltip title={selectedZone?.join(",")}>
          <Typography5
            sx={{
              color: "#717171",
              fontSize: "14px",
              margin: "1rem 0",
              padding: "15px 0 14px",
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "normal",
            }}
          >
            {selectedZone?.length} {translate("Zone selected")} :{" "}
            {selectedZone?.slice(0, 2).join(",")}
            {selectedZone?.length > 2 && "..."}
          </Typography5>
        </Tooltip>
      </Box>
    </Fragment>
  );
};

const SiteSection = ({
  selectedVechile,
  vechiles,
  searchVechile,
  setSelectedVechile,
  handleSelectAll,
  setSearchVechile,
}) => {
  return (
    <Fragment>
      <DestinationHeader
        value={searchVechile}
        setValue={setSearchVechile}
        flexDirection={"column"}
        header={"Select Site"}
        buttonText={"Select All"}
        handleSelectAll={handleSelectAll}
        selected={selectedVechile}
        options={vechiles}
      />

      <Box
        sx={{
          marginTop: "12px",
          height: "240px",
          overflow: "auto",
          "&::-webkit-scrollbar": {
            width: "4px",
            height: "54px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#B5B5C3",
            borderRadius: "5px",
          },
        }}
        display={"flex"}
        flexDirection={"column"}
        gap={"16px"}
      >
        {vechiles
          ?.filter((el) =>
            el?.toLowerCase().includes(searchVechile.toLowerCase())
          )
          .map((item) => (
            <Box
              sx={{ cursor: "pointer" }}
              style={{ paddingTop: "0" }}
              onClick={() => {
                if (selectedVechile.includes(item)) {
                  setSelectedVechile(
                    selectedVechile.filter((name) => name !== item)
                  );
                } else {
                  setSelectedVechile([...selectedVechile, item]);
                }
              }}
            >
              <Box
                display="flex"
                alignItems={"center"}
                justifyContent={
                  localStorage.getItem("language") === "he" ? "end" : "start"
                }
                flexDirection={
                  localStorage.getItem("language") === "he"
                    ? "row-reverse"
                    : "row"
                }
                gap={"12px"}
                style={{ paddingTop: "0" }}
              >
                <Box
                  display="flex"
                  justifyContent={"center"}
                  alignItems="center"
                  width="48px"
                  borderRadius={"12px"}
                  height="48px"
                  bgcolor="#F8F8F8"
                  sx={{
                    border: selectedVechile.includes(item)
                      ? "1px solid"
                      : "none",
                    borderColor: selectedVechile.includes(item)
                      ? "success.main"
                      : "none",
                  }}
                  style={{ paddingTop: "0" }}
                >
                  <FlagOutlinedIcon
                    sx={{
                      color: selectedVechile.includes(item)
                        ? "success.main"
                        : "black",
                      width: "24px",
                      height: "24px",
                    }}
                  />
                </Box>
                <Typography4
                  color={
                    selectedVechile.includes(item)
                      ? "success.main"
                      : "text.primary.main"
                  }
                  sx={{
                    fontFamily: "Roboto",
                    fontSize: "16px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                  }}
                >
                  {item}
                </Typography4>
                {selectedVechile.includes(item) && (
                  <IconButton>
                    <DoneIcon sx={{ color: "success.main" }} />
                  </IconButton>
                )}
                {selectedVechile.includes(item) && (
                  <IconButton
                    sx={{
                      margin:
                        localStorage.getItem("language") === "he"
                          ? "0"
                          : "0 auto",
                    }}
                  >
                    <CloseIcon sx={{ width: "12px", height: "12px" }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
      </Box>
      <Box>
        <Tooltip title={selectedVechile?.join(",")}>
          <Typography5
            sx={{
              color: "#717171",
              fontSize: "14px",
              margin: "1rem 0",
              padding: "15px 0 14px",
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "normal",
            }}
          >
            {selectedVechile?.length} {translate("Site selected")} :{" "}
            {selectedVechile?.slice(0, 2).join(",")}
            {selectedVechile?.length > 2 && "..."}
          </Typography5>
        </Tooltip>
      </Box>
    </Fragment>
  );
};
const RegionSection = ({
  selectedVechile,
  vechiles,
  searchVechile,
  setSelectedVechile,
  handleSelectAll,
  setSearchVechile,
}) => {
  return (
    <Fragment>
      <DestinationHeader
        value={searchVechile}
        setValue={setSearchVechile}
        flexDirection={"column"}
        header={"Select Region"}
        buttonText={"Select All"}
        handleSelectAll={handleSelectAll}
        selected={selectedVechile}
        options={vechiles}
      />

      <Box
        sx={{
          marginTop: "12px",
          height: "240px",
          overflow: "auto",
          "&::-webkit-scrollbar": {
            width: "4px",
            height: "54px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#B5B5C3",
            borderRadius: "5px",
          },
        }}
        display={"flex"}
        flexDirection={"column"}
        gap={"16px"}
      >
        {vechiles
          ?.filter((el) =>
            el?.toLowerCase().includes(searchVechile.toLowerCase())
          )
          .map((item) => (
            <Box
              sx={{ cursor: "pointer" }}
              style={{ paddingTop: "0" }}
              onClick={() => {
                if (selectedVechile.includes(item)) {
                  setSelectedVechile(
                    selectedVechile.filter((name) => name !== item)
                  );
                } else {
                  setSelectedVechile([...selectedVechile, item]);
                }
              }}
            >
              <Box
                display="flex"
                alignItems={"center"}
                justifyContent={
                  localStorage.getItem("language") === "he" ? "end" : "start"
                }
                flexDirection={
                  localStorage.getItem("language") === "he"
                    ? "row-reverse"
                    : "row"
                }
                gap={"12px"}
                style={{ paddingTop: "0" }}
              >
                <Box
                  display="flex"
                  justifyContent={"center"}
                  alignItems="center"
                  width="48px"
                  borderRadius={"12px"}
                  height="48px"
                  bgcolor="#F8F8F8"
                  sx={{
                    border: selectedVechile.includes(item)
                      ? "1px solid"
                      : "none",
                    borderColor: selectedVechile.includes(item)
                      ? "success.main"
                      : "none",
                  }}
                  style={{ paddingTop: "0" }}
                >
                  <FlagOutlinedIcon
                    sx={{
                      color: selectedVechile.includes(item)
                        ? "success.main"
                        : "black",
                      width: "24px",
                      height: "24px",
                    }}
                  />
                </Box>
                <Typography4
                  color={
                    selectedVechile.includes(item)
                      ? "success.main"
                      : "text.primary.main"
                  }
                  sx={{
                    fontFamily: "Roboto",
                    fontSize: "16px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                  }}
                >
                  {item}
                </Typography4>
                {selectedVechile.includes(item) && (
                  <IconButton>
                    <DoneIcon sx={{ color: "success.main" }} />
                  </IconButton>
                )}
                {selectedVechile.includes(item) && (
                  <IconButton
                    sx={{
                      margin:
                        localStorage.getItem("language") === "he"
                          ? "0"
                          : "0 auto",
                    }}
                  >
                    <CloseIcon sx={{ width: "12px", height: "12px" }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
      </Box>
      <Box>
        <Tooltip title={selectedVechile?.join(",")}>
          <Typography5
            sx={{
              color: "#717171",
              fontSize: "14px",
              margin: "1rem 0",
              padding: "15px 0 14px",
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "normal",
            }}
          >
            {selectedVechile?.length} {translate("Region selected")} :{" "}
            {selectedVechile?.slice(0, 2).join(",")}
            {selectedVechile?.length > 2 && "..."}
          </Typography5>
        </Tooltip>
      </Box>
    </Fragment>
  );
};
const VehicleSection = ({
  selectedVechile,
  vechiles,
  searchVechile,
  setSelectedVechile,
  handleSelectAll,
  setSearchVechile,
}) => {
  return (
    <Fragment>
      <DestinationHeader
        value={searchVechile}
        setValue={setSearchVechile}
        flexDirection={"column"}
        header={"Select Location"}
        buttonText={"Select All"}
        handleSelectAll={handleSelectAll}
        selected={selectedVechile}
        options={vechiles}
      />

      <Box
        sx={{
          marginTop: "12px",
          height: "240px",
          overflow: "auto",
          "&::-webkit-scrollbar": {
            width: "4px",
            height: "54px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#B5B5C3",
            borderRadius: "5px",
          },
        }}
        display={"flex"}
        flexDirection={"column"}
        gap={"16px"}
      >
        {vechiles
          ?.filter((el) =>
            el?.toLowerCase().includes(searchVechile.toLowerCase())
          )
          .map((item) => (
            <Box
              sx={{ cursor: "pointer" }}
              style={{ paddingTop: "0" }}
              onClick={() => {
                if (selectedVechile.includes(item)) {
                  setSelectedVechile(
                    selectedVechile.filter((name) => name !== item)
                  );
                } else {
                  setSelectedVechile([...selectedVechile, item]);
                }
              }}
            >
              <Box
                display="flex"
                alignItems={"center"}
                justifyContent={
                  localStorage.getItem("language") === "he" ? "end" : "start"
                }
                flexDirection={
                  localStorage.getItem("language") === "he"
                    ? "row-reverse"
                    : "row"
                }
                gap={"12px"}
                style={{ paddingTop: "0" }}
              >
                <Box
                  display="flex"
                  justifyContent={"center"}
                  alignItems="center"
                  width="48px"
                  borderRadius={"12px"}
                  height="48px"
                  bgcolor="#F8F8F8"
                  sx={{
                    border: selectedVechile.includes(item)
                      ? "1px solid"
                      : "none",
                    borderColor: selectedVechile.includes(item)
                      ? "success.main"
                      : "none",
                  }}
                  style={{ paddingTop: "0" }}
                >
                  <FlagOutlinedIcon
                    sx={{
                      color: selectedVechile.includes(item)
                        ? "success.main"
                        : "black",
                      width: "24px",
                      height: "24px",
                    }}
                  />
                </Box>
                <Typography4
                  color={
                    selectedVechile.includes(item)
                      ? "success.main"
                      : "text.primary.main"
                  }
                  sx={{
                    fontFamily: "Roboto",
                    fontSize: "16px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                  }}
                >
                  {item}
                </Typography4>
                {selectedVechile.includes(item) && (
                  <IconButton>
                    <DoneIcon sx={{ color: "success.main" }} />
                  </IconButton>
                )}
                {selectedVechile.includes(item) && (
                  <IconButton
                    sx={{
                      margin:
                        localStorage.getItem("language") === "he"
                          ? "0"
                          : "0 auto",
                    }}
                  >
                    <CloseIcon sx={{ width: "12px", height: "12px" }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
      </Box>
      <Box>
        <Tooltip title={selectedVechile?.join(",")}>
          <Typography5
            sx={{
              color: "#717171",
              fontSize: "14px",
              margin: "1rem 0",
              padding: "15px 0 14px",
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "normal",
            }}
          >
            {selectedVechile?.length} {translate("Vechile selected")} :{" "}
            {selectedVechile?.slice(0, 2).join(",")}
            {selectedVechile?.length > 2 && "..."}
          </Typography5>
        </Tooltip>
      </Box>
    </Fragment>
  );
};
const DestinationHeader = ({
  buttonText,
  header,
  flexDirection,
  value,
  setValue,
  handleSelectAll,
  selected,
  options,
}) => {
  return (
    <Box
      display={"flex"}
      alignItems="center"
      width={"100%"}
      justifyContent={"space-between"}
      flexDirection={
        localStorage.getItem("language") === "he" ? "row-reverse" : "row"
      }
    >
      <Box
        display={"flex"}
        alignItems={flexDirection === "column" ? "flex-start" : "center"}
        flexWrap={"wrap"}
        flexDirection={flexDirection ?? "row"}
        textAlign="left"
        gap={"2px"}
      >
        <Typography3 sx={{ paddingLeft: "3px" }}>
          {translate(header)}
        </Typography3>
        <Button
          sx={{ padding: 0, marginTop: flexDirection ? "-10px" : "0" }}
          variant="text"
          onClick={() => {
            handleSelectAll(
              header,
              selected?.length === options?.length ? [] : options
            );
          }}
        >
          <Typography5 sx={{ padding: 0 }}>
            {selected?.length === options?.length
              ? translate("Deselect_All")
              : translate("Select_All")}
          </Typography5>
        </Button>
      </Box>

      <TextField
        sx={{
          maxWidth: "134px",
          fontSize: "13px",
          display: "flex",
          justifyContent: "space-between",
        }}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="start">
              <SearchIcon size={"16px"} color={"grey"} />
            </InputAdornment>
          ),
          style: {
            height: "33px",
            fontFamily: "Poppins",
            fontSize: "13px",
            fontStyle: "normal",
            fontHeight: "400",
            lineHeight: "21.45px",
          },
        }}
        // placeholder={header && translate("Search")}
        placeholder={translate("Search")}
      />
    </Box>
  );
};

export default DestinationFilter;
