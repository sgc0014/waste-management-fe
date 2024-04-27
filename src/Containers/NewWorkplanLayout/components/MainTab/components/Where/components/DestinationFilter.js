import { getAllContainers } from "@/API/Container/Container";
import { ContainedButton } from "@/Components/Buttons";
import { getRegionList } from "@/Redux/Action/regionAction";
import { getSiteList } from "@/Redux/Action/siteAction";
import { GET_ALL_CONTAINER_SUCCESS } from "@/Redux/Action/types";
import {
  filterVehicles,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {
  default as CloseIcon
} from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import SearchIcon from "@mui/icons-material/Search";
import {
  Button, Checkbox, Grid,
  IconButton,
  InputAdornment,
  Typography as MuiTypography,
  TextField, Tooltip, styled, useMediaQuery, useTheme
} from "@mui/material";
import { Box } from "@mui/system";
import { isEmpty } from "lodash";
import { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { translate } from "../../../../../../../helpers/common";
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
  // useEffect(() => {
  //   dispatch(getSiteList());
  //   dispatch(getRegionList());
  //   dispatch(getAllCities());
  //   dispatch(getZoneList());
  // }, []);
  const { Sites } = useSelector((state) => state.siteReducer);
  const { Region } = useSelector((state) => state.regionReducer);
  const { Cities } = useSelector((state) => state.cityReducer);
  const { Zones } = useSelector((state) => state.zoneReducer);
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
    const filterData = {
      zone: Zones
        ?.filter((el) => selectedZone?.includes(el?.name))
        ?.map((el) => el?.id),
      siteIds: Sites
        ?.filter((el) => stateSelectedSite?.includes(el?.name))
        ?.map((el) => el?.id),
      city: Cities
        ?.filter((el) => selectedCity?.includes(el?.name))
        ?.map((el) => el?.id),
      region: Region
        ?.filter((el) => stateSelectedRegion?.includes(el?.name))
        ?.map((el) => el?.id)
    }
    dispatch(getSiteList(1, 999999999, null, null, filterData));
    dispatch(getRegionList(1, 999999999, null, null, filterData));
    getAllContainers(
      1,
      99999999999,
      null,
      null,
      null,
      null,
      null,
      Sites
        ?.filter((el) => stateSelectedSite?.includes(el?.name))
        ?.map((el) => el?.id),
      Region
        ?.filter((el) => stateSelectedRegion?.includes(el?.name))
        ?.map((el) => el?.id),
      Cities
        ?.filter((el) => selectedCity?.includes(el?.name))
        ?.map((el) => el?.id),
      Zones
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

  console.log("selectedd", destinations, zones, Region);

  const theme = useTheme();
  const smallSc = useMediaQuery(theme.breakpoints.down(1300))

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
           <Box
             item
             sx={{
               width: "390px",
               paddingLeft: "15px",
             }}
           >

             {smallSc ?
               <SmallCitySection
                 selectedCity={selectedCity}
                 destinations={Cities?.map((el) => el?.name)}
                 searchCity={searchCity}
                 setSearchCity={setSearchCity}
                 handleSelectAll={handleSelectAll}
                 setSelectedCity={setSelectedCity}
               />
               : <CitySection
                 selectedCity={selectedCity}
                 destinations={Cities?.map((el) => el?.name)}
                 searchCity={searchCity}
                 setSearchCity={setSearchCity}
                 handleSelectAll={handleSelectAll}
                 setSelectedCity={setSelectedCity}
               />}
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
               zones={Zones?.map((el) => el?.name)}
               searchZone={searchZone}
               setSelectedZone={setSelectedZone}
               handleSelectAll={handleSelectAll}
               setSearchZone={setSearchZone}
             />
           </Box>
           <Box item sx={{ width: "328px", paddingLeft: "32px" }}>
             <RegionSection
               selectedVechile={stateSelectedRegion}
               vechiles={Region?.map((el) => el?.name)}
               searchVechile={searchRegion}
               setSelectedVechile={setSelectedRegion}
               handleSelectAll={handleSelectAll}
               setSearchVechile={setSearchRegion}
             />
           </Box>
           <Box item sx={{ width: "328px", paddingLeft: "32px" }}>
             <SiteSection
               selectedVechile={stateSelectedSite}
               vechiles={Sites?.map((el) => el?.name)}
               searchVechile={searchSite}
               setSelectedVechile={setSelectedSite}
               handleSelectAll={handleSelectAll}
               setSearchVechile={setSearchSite}
             />
           </Box>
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

              {smallSc ?
                <SmallCitySection
                  selectedCity={selectedCity}
                  destinations={Cities?.map((el) => el?.name)}
                  searchCity={searchCity}
                  setSearchCity={setSearchCity}
                  handleSelectAll={handleSelectAll}
                  setSelectedCity={setSelectedCity}
                />
                : <CitySection
                  selectedCity={selectedCity}
                  destinations={Cities?.map((el) => el?.name)}
                  searchCity={searchCity}
                  setSearchCity={setSearchCity}
                  handleSelectAll={handleSelectAll}
                  setSelectedCity={setSelectedCity}
                />}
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
                zones={Zones?.map((el) => el?.name)}
                searchZone={searchZone}
                setSelectedZone={setSelectedZone}
                handleSelectAll={handleSelectAll}
                setSearchZone={setSearchZone}
              />
            </Box>
            <Box item sx={{ width: "328px", paddingLeft: "32px" }}>
              <RegionSection
                selectedVechile={stateSelectedRegion}
                vechiles={Region?.map((el) => el?.name)}
                searchVechile={searchRegion}
                setSelectedVechile={setSelectedRegion}
                handleSelectAll={handleSelectAll}
                setSearchVechile={setSearchRegion}
              />
            </Box>
            <Box item sx={{ width: "328px", paddingLeft: "32px" }}>
              <SiteSection
                selectedVechile={stateSelectedSite}
                vechiles={Sites?.map((el) => el?.name)}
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





const CitySection = ({
  selectedCity,
  destinations,
  searchCity,
  setSearchCity,
  handleSelectAll,
  setSelectedCity,
}) => {
  const theme = useTheme()
  console.log("selectedCity", selectedCity,);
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
                  width="80px"
                  borderRadius={"8px"}
                  height="80px"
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
              textAlign:localStorage.getItem('language') === 'he' ? 'right':'left',
               direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'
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


const SmallCitySection = ({
  selectedCity,
  destinations,
  searchCity,
  setSelectedCity,
  handleSelectAll,
  setSearchCity,
}) => {
  const theme = useTheme();
  const smallSc = useMediaQuery(theme.breakpoints.down(1300))
  console.log('theme.breakpoints.down', theme.breakpoints.down(1300), smallSc)
  return (
    <Fragment>
      <DestinationHeader
        value={searchCity}
        setValue={setSearchCity}
        flexDirection={"column"}
        header={"Select City"}
        buttonText={"Select_All"}
        handleSelectAll={handleSelectAll}
        selected={selectedCity}
        options={destinations}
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
          {destinations
            ?.filter((el) =>
              el?.toLowerCase().includes(searchCity.toLowerCase())
            )
            .map((item) => (
              <Box
                sx={{ cursor: "pointer" }}
                style={{ paddingTop: "0" }}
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
                    height="48px"
                    minWidth="48px"
                    minHeight="48px"
                    borderRadius={"12px"}
                    bgcolor="#F8F8F8"
                    sx={{
                      border: selectedCity?.includes(item)
                        ? "1px solid"
                        : "none",
                      borderColor: selectedCity?.includes(item)
                        ? "success.main"
                        : "none",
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
                  </Box>

                  <Typography4
                    color={
                      selectedCity?.includes(item)
                        ? "success.main"
                        : "text.primary.main"
                    }
                    sx={{ fontSize: "15px" }}
                  >
                    {item}
                  </Typography4>
                  {selectedCity?.includes(item) && !smallSc && (
                    <IconButton>
                      <DoneIcon sx={{ color: "success.main" }} />
                    </IconButton>
                  )}
                  {selectedCity?.includes(item) && smallSc && (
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
              textAlign:localStorage.getItem('language') === 'he' ? 'right':'left',
               direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'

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
  const theme = useTheme();
  const smallSc = useMediaQuery(theme.breakpoints.down(1300))
  console.log('theme.breakpoints.down', theme.breakpoints.down(1300), smallSc)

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
                    minWidth="48px"
                    minHeight="48px"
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
                    sx={{ fontSize: "15px" }}
                  >
                    {item}
                  </Typography4>
                  {selectedZone?.includes(item) && !smallSc && (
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
              textAlign:localStorage.getItem('language') === 'he' ? 'right':'left',
               direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'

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
  const theme = useTheme();
  const smallSc = useMediaQuery(theme.breakpoints.down(1300))
  console.log('theme.breakpoints.down', theme.breakpoints.down(1300), smallSc)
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
                  minWidth="48px"
                  minHeight="48px"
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
                    fontSize: "15px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                  }}
                >
                  {item}
                </Typography4>
                {selectedVechile.includes(item) && !smallSc && (
                  <IconButton>
                    <DoneIcon sx={{ color: "success.main", width: "12px", height: "12px" }} />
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
              textAlign:localStorage.getItem('language') === 'he' ? 'right':'left',
               direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'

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
  const theme = useTheme();
  const smallSc = useMediaQuery(theme.breakpoints.down(1300))
  console.log('theme.breakpoints.down', theme.breakpoints.down(1300), smallSc)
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
                  minWidth="48px"
                  minHeight="48px"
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
                    fontSize: "15px",
                    fontStyle: "normal",
                    fontWeight: 400,
                    lineHeight: "normal",
                  }}
                >
                  {item}
                </Typography4>
                {selectedVechile.includes(item) && !smallSc && (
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
              textAlign:localStorage.getItem('language') === 'he' ? 'right':'left',
               direction:localStorage.getItem('language') === 'he' ? 'rtl':'ltr'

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
  const theme = useTheme();
  const smallSc = useMediaQuery(theme.breakpoints.down(1300))
  return (
    <Box
      display={"flex"}
      alignItems="center"
      width={"100%"}
      justifyContent={"space-between"}
     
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
          maxWidth: smallSc ? '108px' : "134px",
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
