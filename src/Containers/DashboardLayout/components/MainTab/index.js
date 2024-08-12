import {
  Delete,
  Edit,
  FavoriteBorder,
  FavoriteOutlined,
  House,
  List,
  Search,
} from "@mui/icons-material";
import {
  Button,
  Tab,
  Tabs,
  Typography,
  styled,
  Popover,
  InputAdornment,
  TextField,
  ListItem,
  List as MuiList,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { Box } from "@mui/system";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import {
  favoriteDashboardDelete,
  onSelectFavorite,
  resetFilterAndFilter,
  setAllFilter,
  setFilterTabValue,
} from "../../../../Redux/Action/filterAction";
import FavoriteModal from "../FavoriteModal";
import Filter from "./components/Filter";
import { useTranslation } from "react-i18next";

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
const FavoriteButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "favoriteSelected",
})(({ theme, favoriteSelected }) => ({
  border: "1px solid #EBEBEB",
  borderRadius: "40px",
  background: favoriteSelected ? theme.palette.success.main : "#FBFAFA",
  "&:hover": {
    borderRadius: "40px",

    background: favoriteSelected ? theme.palette.success.main : "#FBFAFA",
  },
}));
function MainTab({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  stateSelectedCity,
  setSelectedCity,
  stateSelectedZone,
  setSelectedZone,
  stateSelectedVechile,
  setSelectedVechile,
  stateSelectedMeasure,
  setSelectedMeasure,
  stateSelectedDate,
  setStateSelectedDate,
  stateSelectedRange,
  setStateSelectedRange,
  stateIsFlexible,
  setStateIsFlexible,
  stateIsDynamicDate,
  setStateIsDynamicDate,
  stateGroupBy,
  setStateGroupBy,
  stateSelectedLocation,
  setSelectedLocation,
  handleFilter,
  stateDashboardType,
  setStateDashboardType,
  stateSelectedContainer,
  setSelectedContainer,
  stateSelectedContainerMeasures,
  setStateSelectedContainerMeasures,
  stateSelectedPickup,
  setSelectedPickup,
  stateVehicleGroup,
  setStateVehicleGroup,
  stateContainerGroup,
  setStateContainerGroup,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion,
  selectedVechileType,
  setSelectedVechileType,
  setStateWorkplanMode,
stateWorkplanMode
}) {
  const {t:translate} = useTranslation()

  const dispatch = useDispatch();
  const router = useLocation();
  const { favorite, favoriteList, filterTabValue, vechiles ,openFavModal} = useSelector(
    (state) => state.filterReducer
  );

  const setOpenFavModal = (value)=>{
    dispatch(setAllFilter({
      openFavModal:value
    }))
  }
  const handleChange = (event, newValue) => {
    setActiveTab("where");
    dispatch(setFilterTabValue(newValue));
    if (newValue !== 0) {
      const selectedFavorite = favoriteList[newValue - 1] ?? null;
      if (selectedFavorite) {
        if (!favorite || favorite?._id !== selectedFavorite?.id) {
          dispatch(onSelectFavorite(selectedFavorite?.id, router));
        }
      }
    } else {
      dispatch(resetFilterAndFilter());
    }
  };
  const handleFavorite = () => {
    setOpenFavModal(true);
    toggleExpand();
  };

  const favoriteSelected = favorite && favorite.type === "filter";

  return (
    <Box display={"flex"} flexDirection={"column"} gridgap={"26px"}>
      <Box
        display={"flex"}
        justifyContent={"center"}
        gridgap={"32px"}
        maxWidth={"72%"}
      >
        <Tabs value={filterTabValue} onChange={handleChange}>
          <Tab label={translate("Dashboard")} color="black" />
          {favoriteList &&
            favoriteList?.map((favoriteItem) => (
              <Tab label={favoriteItem?.name ?? "Dashboard"} color="black" />
            ))}
        </Tabs>
      </Box>
      <ToastContainer />
      <FavoriteModal
        handleFilter={handleFilter}
        open={openFavModal}
        setOpen={setOpenFavModal}
      />

      <div role="tabpanel">
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          mt={"33px"}
          gap={"25px"}
        >
          <Filter
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            handleFilter={handleFilter}
            expand={expand}
            toggleExpand={toggleExpand}
            stateSelectedCity={stateSelectedCity}
            setSelectedCity={setSelectedCity}
            stateSelectedZone={stateSelectedZone}
            setSelectedZone={setSelectedZone}
            stateSelectedVechile={stateSelectedVechile}
            setSelectedVechile={setSelectedVechile}
            stateSelectedMeasure={stateSelectedMeasure}
            setSelectedMeasure={setSelectedMeasure}
            stateSelectedDate={stateSelectedDate}
            setStateSelectedDate={setStateSelectedDate}
            stateSelectedRange={stateSelectedRange}
            setStateSelectedRange={setStateSelectedRange}
            stateIsFlexible={stateIsFlexible}
            setStateIsFlexible={setStateIsFlexible}
            setStateIsDynamicDate={setStateIsDynamicDate}
            stateIsDynamicDate={stateIsDynamicDate}
            stateGroupBy={stateGroupBy}
            setStateGroupBy={setStateGroupBy}
            stateSelectedLocation={stateSelectedLocation}
            setSelectedLocation={setSelectedLocation}
            stateDashboardType={stateDashboardType}
            setStateDashboardType={setStateDashboardType}
            stateSelectedContainer={stateSelectedContainer}
            setSelectedContainer={setSelectedContainer}
            stateSelectedContainerMeasures={stateSelectedContainerMeasures}
            setStateSelectedContainerMeasures={
              setStateSelectedContainerMeasures
            }
            stateSelectedPickup={stateSelectedPickup}
            setSelectedPickup={setSelectedPickup}
            stateVehicleGroup={stateVehicleGroup}
            setStateVehicleGroup={setStateVehicleGroup}
            stateContainerGroup={stateContainerGroup}
            setStateContainerGroup={setStateContainerGroup}
            stateSelectedRegion={stateSelectedRegion}
            setSelectedRegion={setSelectedRegion}
            stateSelectedSite={stateSelectedSite}
            setSelectedSite={setSelectedSite}
            selectedVechileType={selectedVechileType}
            setSelectedVechileType={setSelectedVechileType}
            setStateWorkplanMode={setStateWorkplanMode}
            stateWorkplanMode={stateWorkplanMode}
          />
          <FavoriteSection
            router={router}
            dispatch={dispatch}
            setOpenFavModal={setOpenFavModal}
          />
        </Box>
      </div>
    </Box>
  );
}

export const FavoriteSection = ({ router, dispatch, setOpenFavModal }) => {
  const { favorite, favoriteList, filterTabValue, vechiles } = useSelector(
    (state) => state.filterReducer
  );
  const {t:translate} = useTranslation()

  const setFav = (fav, set = false) => {
    if (!set && favorite && favorite?.id === fav?.id) {
      dispatch(resetFilterAndFilter());
    } else {
      dispatch(onSelectFavorite(fav?.id, router));
    }
  };
  const handleFavorite = () => {
    setOpenFavModal(true);
  };

  const favoriteSelected = favorite && favorite.type === "filter";

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [searchValue, setSearchValue] = React.useState("");

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const deleteFav = (id) => {
    dispatch(favoriteDashboardDelete(id));
  };
  return (
    <>
      {router.pathname.includes("alerts") ||
      router.pathname.includes("notifications") ? (
        ""
      ) : !!favoriteList.length ? (
        <FavoriteButton
          sx={{}}
          favoriteSelected={favoriteSelected}
          onClick={handleClick}
          variant={"outlined"}
          color={"inherit"}
          startIcon={
            <List
              color="black"
              style={{
                fill:favoriteSelected ?'#fff' : "#000",
                marginLeft:
                  localStorage.getItem("language") === "he" ? "5px" : 0,
              }}
            />
          }
        >
          <Typography1 isFavorite={favoriteSelected}>
            {!!favoriteList.length
              ? translate("My Favorites List")
              : translate("Add to Favorites")}
          </Typography1>
        </FavoriteButton>
      ) : (
        <FavoriteButton
          sx={{}}
          favoriteSelected={favoriteSelected}
          onClick={handleFavorite}
          variant={"outlined"}
          color={"inherit"}
          startIcon={
            favoriteSelected ? (
              <FavoriteOutlined fontSize="small" 
              sx={{

                marginLeft:
                  localStorage.getItem("language") === "he" ? "5px" : 0,
              }}
              />
            ) : (
              <FavoriteBorder
                fontSize="small"
                sx={{
                  fill: "#000",

                  marginLeft:
                    localStorage.getItem("language") === "he" ? "5px" : 0,
                }}
              />
            )
          }
        >
          <Typography1 isFavorite={favoriteSelected}>
            {favoriteSelected
              ? translate("Edit Favorite")
              : translate("Add to Favorites")}
          </Typography1>
        </FavoriteButton>
      )}
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        disableScrollLock={true}
      >
        <Box
        sx={{
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",

        }}
        p={"10px"}>
          <TextField
            value={searchValue}
            autoComplete="off"
            onChange={(e) => {
              setSearchValue(e.target.value);
            }}
            variant="outlined"
            placeholder={translate("Search")}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
              style: {
                height: "35px",
                borderRadius: "7px",
                marginTop: "10px",
              },
              autoComplete: "off",
            }}
            inputProps={{
              autoComplete: "off",
              id: "newText",
            }}
            fullWidth
          />
        </Box>
        <Box>
          <MuiList
            style={{ minWidth: "280px", height: "170px", overflow: "auto", 
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",
          }}
          >
            {favoriteList
              .filter((el) =>
                el?.name?.toLowerCase().includes(searchValue?.toLowerCase())
              )
              .map((list) => (
                <ListItem id={list?.id} disablePadding>
                  <ListItemButton
                    onClick={() => {
                      setFav(list);
                    }}
                  >
                    <ListItemText
                    sx={{
          textAlign: localStorage.getItem("language") === "he" ? "right" : "left",

                    }}
                      primary={
                        <Typography fontSize={"14px"}>{list?.name}</Typography>
                      }
                    />
                    <Box display={"flex"} alignItems={"center"}>
                      <ListItemButton>
                        <House fontSize="small" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();

                          handleFavorite();
                        }}
                      >
                        <Edit fontSize="small" />
                      </ListItemButton>
                      <ListItemButton
                        disableRipple
                        focusRipple={false}
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          deleteFav(list?.id);
                        }}
                      >
                        <Delete fontSize="small" />
                      </ListItemButton>
                    </Box>
                  </ListItemButton>
                </ListItem>
              ))}
          </MuiList>
        </Box>
        <Box 
        sx={{
          direction: localStorage.getItem("language") === "he" ? "rtl" : "ltr",

        }}
        p={"10px"}>
          <Button
            onClick={handleFavorite}
            fullWidth
            variant={"contained"}
            color="info"
          >
            {translate("New Dashboard")}
          </Button>
        </Box>
      </Popover>
    </>
  );
};

export default MainTab;
