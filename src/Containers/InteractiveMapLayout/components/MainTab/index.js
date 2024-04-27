import {
  Tab,
  Tabs,
  Typography,
  TextField,
  Popover,
  ListItem,
  List as MuiList,
  ListItemButton,
  ListItemText,
  InputAdornment,
  styled,
  Button,
} from "@mui/material";
import { Box } from "@mui/system";
import { ToastContainer } from "react-toastify";
import { translate } from "../../../../helpers/common";
import Filter from "./components/Filter";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import {
  Delete,
  Edit,
  House,
  List,
  Search,
  FavoriteBorder,
  FavoriteOutlined,
} from "@mui/icons-material";
import FavoriteModal from "../FavoriteModal";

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
  lastOpenActiveMapTab,
}) {
  const [openFavModal, setOpenFavModal] = useState(false);

  const dispatch = useDispatch();
  const router = useLocation();
  return (
    <Box display={"flex"} flexDirection={"column"} gridgap={"26px"}>
      <Box
        mt={"29px"}
        display={"flex"}
        justifyContent={"start"}
        gridgap={"32px"}
        pl={'7px'}
      >
        <Typography color={"text.primary"}>
          <h5>{translate("Interactive Map Filter")}</h5>
        </Typography>
      </Box>
      <ToastContainer />

      <div role="tabpanel">
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          gap={"25px"}
          mt={'12px'}
        >
          <Filter
            expand={expand}
            toggleExpand={toggleExpand}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            lastOpenActiveMapTab={lastOpenActiveMapTab}
          />
          <FavoriteSection
            router={router}
            dispatch={dispatch}
            setOpenFavModal={setOpenFavModal}
          />
          <FavoriteModal
            handleFilter={() => {}}
            open={openFavModal}
            setOpen={setOpenFavModal}
          />

          {/* <Form.Select
            onChange={(e) => {
              localStorage.setItem("language", e?.target?.value);
              window.location.reload();
            }}
            style={{ width: "100px" }}
          >
            <option
              value="en"
              selected={
                localStorage.getItem("language") === "en" ||
                !localStorage.getItem("language")
              }
            >
              English
            </option>
            <option
              value="he"
              selected={localStorage.getItem("language") === "he"}
            >
              עברית
            </option>
          </Form.Select> */}
        </Box>
      </div>
    </Box>
  );
}

export const FavoriteSection = ({ router, dispatch, setOpenFavModal }) => {
  const { favorite, favoriteList, filterTabValue, vechiles } = useSelector(
    (state) => state.filterReducer
  );

  const setFav = (fav, set = false) => {
    if (!set && favorite && favorite?.id === fav?.id) {
      // dispatch(resetFilterAndFilter());
    } else {
      // dispatch(onSelectFavorite(fav?.id, router));
    }
  };
  const handleFavorite = () => {
    setOpenFavModal(true);
  };

  const favoriteSelected = favorite && favorite.type === "filter";

  const [anchorEl, setAnchorEl] = useState(null);
  const [searchValue, setSearchValue] = useState("");

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const deleteFav = (id) => {
    // dispatch(favoriteDashboardDelete(id));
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
                fill: "#000",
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
          style={{}}
          startIcon={
            favoriteSelected ? (
              <FavoriteOutlined
                fontSize="small"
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
        <Box p={"10px"}>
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
            style={{ minWidth: "280px", height: "170px", overflow: "auto" }}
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
                          setFav(list, true);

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
        <Box p={"10px"}>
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
