import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {
  default as Close,
  default as CloseIcon,
} from "@mui/icons-material/Close";
import DirectionsCarFilledIcon from "@mui/icons-material/DirectionsCarFilled";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import DoneIcon from "@mui/icons-material/Done";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import SearchIcon from "@mui/icons-material/Search";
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
} from "../../../../../../../Redux/Action/interactiveMapAction";
import darkBar from "../../../../../../../assets/images/darkBar.svg";
import darkCharger from "../../../../../../../assets/images/darkCharger.svg";
import successCharger from "../../../../../../../assets/images/successCharger.svg";
import sucessBar from "../../../../../../../assets/images/sucessBar.svg";
import { translate } from "../../../../../../../helpers/common";
import { AccessTime } from "@mui/icons-material";
import { toast } from "react-toastify";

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
  setSelectedVechile,
  selectedLocation,
  setSelectedLocation,
  stateContainerSite,
  setStateContainerSite,
}) {
  const [searchCity, setSearchCity] = useState("");
  const [searchZone, setSearchZone] = useState("");
  const [searchVechile, setSearchVechile] = useState("");

  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);

  const { destinations, zones, locations, favoriteList } = useSelector(
    (state) => state.mapReducer
  );

  const { containerSiteOptions } = useSelector((state) => state.mapReducer);
  console.log("containerSiteOptions", containerSiteOptions, locations);

  const handleSelectAll = (name, value) => {
    console.log("hello", name, value);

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
    } else {
      setStateContainerSite(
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


  return (
    <Grid container spacing={1}>
      <Fragment>
          <Grid
            item
            xs={4}
            sx={{
              borderRight: "1px solid #EBEBEB",
              paddingRight: "15px",
            }}
          >
            <CitySection
              selectedCity={selectedCity}
              destinations={Cities.map(el => el?.name)}
              searchCity={searchCity}
              setSearchCity={setSearchCity}
              handleSelectAll={handleSelectAll}
              setSelectedCity={setSelectedCity}
            />
          </Grid>
          <Grid
            item
            xs={4}
            sx={{
              borderRight: "1px solid #EBEBEB",
              paddingRight: "15px",
            }}
          >
            <ZoneSection
              selectedZone={selectedZone}
              zones={Zones.map(el => el?.name)}
              searchZone={searchZone}
              setSelectedZone={setSelectedZone}
              handleSelectAll={handleSelectAll}
              setSearchZone={setSearchZone}
            />
          </Grid>
          <Grid item xs={4} sx={{ paddingRight: "15px" }}>
            <VehicleSection
              selectedVechile={stateContainerSite}
              vechiles={Sites?.map((el) => el?.name)}
              searchVechile={searchVechile}
              setSelectedVechile={setStateContainerSite}
              handleSelectAll={handleSelectAll}
              setSearchVechile={setSearchVechile}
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
        </Fragment>
    </Grid>
  );
}

const CitySection = ({
  selectedCity,
  destinations,
  searchCity,
  setSearchCity,
  handleSelectAll,
  setSelectedCity,
}) => {
  return (
    <Fragment>
      <DestinationHeader
        selected={selectedCity}
        options={destinations}
        value={searchCity}
        setValue={setSearchCity}
        header={"Select city"}
        buttonText={translate("Select_All")}
        handleSelectAll={handleSelectAll}
      />
      <Grid
        sx={{
          paddingTop: "20px",
          height: "348px",
          overflow: "auto",
        }}
        container
        spacing={1}
      >
        {destinations
          ?.filter((el) => el?.toLowerCase().includes(searchCity.toLowerCase()))
          .map((item) => (
            <Grid key={item} item xs={4} sx={{ cursor: "pointer" }}>
              <Box
                display="flex"
                justifyContent={"center"}
                alignItems="center"
                width="104px"
                borderRadius={"12px"}
                height="104px"
                bgcolor="#F8F8F8"
                position="relative"
                margin={"0 auto"}
                sx={{
                  border: selectedCity.includes(item) ? "1px solid " : "none",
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
                color={selectedCity?.includes(item) ? "success.main" : "black"}
                sx={{ fontSize: "12px", maxWidth: "97px", margin: "0 auto" }}
              >
                {item}
              </Typography>
            </Grid>
          ))}
      </Grid>
      <Box pt={"26px"}>
        <Typography5 sx={{ color: "#717171" }}>
          {selectedCity.length} {translate("City selected")} :{" "}
          {selectedCity?.join(",")}
        </Typography5>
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
      <Box
        sx={{
          paddingTop: "12px",
          height: "348px",
          overflow: "auto",
        }}
        display={"flex"}
        flexDirection={"column"}
        gap={"16px"}
      >
        {zones
          ?.filter((el) => el?.toLowerCase().includes(searchZone.toLowerCase()))
          .map((item) => (
            <Box
              sx={{ cursor: "pointer" }}
              onClick={() => {
                if (selectedZone.includes(item)) {
                  setSelectedZone(selectedZone.filter((name) => name !== item));
                } else {
                  setSelectedZone([...selectedZone, item]);
                }
              }}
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
                    border: selectedZone?.includes(item) ? "1px solid" : "none",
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
                      width: "12px",
                      height: "15px",
                    }}
                  />
                </Box>
                <Typography4
                  color={
                    selectedZone?.includes(item)
                      ? "success.main"
                      : "text.primary.main"
                  }
                >
                  {item}
                </Typography4>
                {selectedZone?.includes(item) && (
                  <IconButton>
                    <DoneIcon sx={{ color: "success.main" }} />
                  </IconButton>
                )}
                {selectedZone?.includes(item) && (
                  <IconButton sx={{ margin: "0 auto" }}>
                    <CloseIcon sx={{ width: "12px", height: "12px" }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
      </Box>
      <Box pt={"26px"}>
        <Typography5 sx={{ color: "#717171" }}>
          {selectedZone.length} {translate("Zone selected")} :{" "}
          {selectedZone?.join(",")}
        </Typography5>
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
        header={"Select Site"}
        buttonText={"Select All"}
        handleSelectAll={handleSelectAll}
        selected={selectedVechile}
        options={vechiles}
      />

      <Box
        sx={{
          paddingTop: "12px",
          height: "348px",
          overflow: "auto",
        }}
        display={"flex"}
        flexDirection={"column"}
        gap={"16px"}
      >
        {vechiles
          ?.filter((el) =>
            el?.toString().toLowerCase().includes(searchVechile.toLowerCase())
          )
          .map((item) => (
            <Box
              sx={{ cursor: "pointer" }}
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
                    border: selectedVechile.includes(item)
                      ? "1px solid"
                      : "none",
                    borderColor: selectedVechile.includes(item)
                      ? "success.main"
                      : "none",
                  }}
                >
                  <FlagOutlinedIcon
                    sx={{
                      color: selectedVechile.includes(item)
                        ? "success.main"
                        : "black",
                      width: "12px",
                      height: "15px",
                    }}
                  />
                </Box>
                <Typography4
                  color={
                    selectedVechile.includes(item)
                      ? "success.main"
                      : "text.primary.main"
                  }
                >
                  {item}
                </Typography4>
                {selectedVechile.includes(item) && (
                  <IconButton>
                    <DoneIcon sx={{ color: "success.main" }} />
                  </IconButton>
                )}
                {selectedVechile.includes(item) && (
                  <IconButton sx={{ margin: "0 auto" }}>
                    <CloseIcon sx={{ width: "12px", height: "12px" }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
      </Box>
      <Box pt={"26px"}>
        <Typography5 sx={{ color: "#717171" }}>
          {selectedVechile.length} {translate("Site selected")} :{" "}
          {selectedVechile?.join(",")}
        </Typography5>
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
      pb={"20px"}
    >
      <Box
        display={"flex"}
        alignItems={"center"}
        flexWrap={"wrap"}
        flexDirection={flexDirection ?? "row"}
        gap={"2px"}
      >
        <Typography3>{translate(header)}</Typography3>
        <Button
          sx={{ padding: 0, marginTop: flexDirection ? "-10px" : "0" }}
          variant="text"
          onClick={() => {
            handleSelectAll(
              header,
              selected.length === options.length ? [] : options
            );
          }}
        >
          <Typography5 sx={{ padding: 0 }}>
            {selected.length === options.length
              ? translate("Deselect_All")
              : translate("Select_All")}
          </Typography5>
        </Button>
      </Box>

      <TextField
        sx={{ maxWidth: "160px" }}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          style: {
            height: "33px",
          },
        }}
        // placeholder={header && translate("Search")}
        placeholder={translate("Search")}
      />
    </Box>
  );
};

export default DestinationFilter;
