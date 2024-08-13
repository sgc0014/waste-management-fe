import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import {
  ClickAwayListener,
  Divider,
  Grow,
  Typography,
  Button,
  TextField,
  styled,
  Popover,
  FormControlLabel,
  InputAdornment,
  Tooltip,
  IconButton,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getAllLocationWithLimitedData } from "@/Redux/Action/locationAction";

import Popper from "@mui/material/Popper";
import Fade from "@mui/material/Fade";
import dotsSvg from "@/assets/images/dots-vertical.svg";
import refreshSvg from "@/assets/images/refresh.svg";
import pencilSvg from "@/assets/images/pencil-outline.svg";
import deleteSvg from "@/assets/images/delete-outline.svg";
import eyeOutlineSvg from "@/assets/images/eye-outline.svg";
import { ContainedButton } from "@/Components/Buttons";
import { StyledBox, Typography3 } from ".";
import checkmarkSvg from "@/assets/images/checkmark.svg";
import { Add, Edit, Remove, Search } from "@mui/icons-material";
import { AddNewRoute } from ".";
import {
  deleteWorkplanRoutesSave,
  saveWorkplanRoutesSave,
  saveWorkplanRuleStart,
  setWorkplanAllFilter,
} from "@/Redux/Action/workplanAction";
import { StyledCheckbox } from "@/Components/StyledCheckbox";
import CustomDialog from "@/Components/CustomDialog";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const StyledTextField = styled((props) => {
  const { ...other } = props;
  return <TextField {...other} />;
})(({ theme }) => ({
  size: "small",

  maxWidth: "300px",
  width: "max-content",
  backgroundColor: "transparent",
  border: "none",
  outline: "none",

  "& .css-1t8l2tu-MuiInputBase-input-MuiOutlinedInput-input": {
    padding: "7px 10px",
  },

  "&:hover": {
    border: "none",
    outline: "none",
  },
}));

export const SingleRoute = ({ route, setRouteList }) => {
  const { start_point_address, end_point_address, name, id: routeId } = route;
  const { selectedManagedRoute, managedRouteLoading } = useSelector(
    (state) => state.workplanReducer
  );
  const {t:translate} = useTranslation()

console.log('route1==>',route)
  const dispatch = useDispatch();
  const [editMode, setEditMode] = React.useState(false);
  const [routeName, setRouteName] = React.useState("Managed Route");
  const [startAddress, setStartAddress] = React.useState(null);
  const [endAddress, setEndAddress] = React.useState(null);
 
  

  useEffect(() => {
    setRouteName(name);
    setStartAddress(start_point_address);
    setEndAddress(end_point_address);
  }, [route]);

  const saveRoute = () => {
    dispatch(
      saveWorkplanRoutesSave(
        {
          name: routeName,
          start_point_address: startAddress?.id,
          end_point_address: endAddress?.id,
          id: String(routeId)?.includes("new") ? null : routeId,
        },
        () => {
          setEditMode(false);
        }
      )
    );
  };

  const handleAdd = () => {
    if(selectedManagedRoute.length === 0){
      dispatch(
        setWorkplanAllFilter({
          selectedManagedRoute: [...selectedManagedRoute, route],
        })
      );
    }else{
      toast.error('Only one managed route can be selected')
    }
   
  };
  const handleRemove = () => {
    dispatch(
      setWorkplanAllFilter({
        selectedManagedRoute: selectedManagedRoute.filter(
          (d) => d?.id !== route?.id
        ),
      })
    );
  };

  const handleDeleteNew = (data) => {
    setRouteList((prev) => prev.filter((d) => d?.id !== data?.id));
  };
  return (
    <Box>
      <Box
        width={"100%"}
        display={"flex"}
        flexDirection={"column"}
        alignItems={"space-between"}
        p={"16px 0 "}
      >
        <Divider />
        
        <Box
          display={"flex"}
          alignItems={"center"}
          justifyContent={"space-between"}
          width={"100%"}
          gap={"5px"}
          p={"16px 0"}
        >
          <Box display={"flex"} alignItems={"center"} gap={"5px"}>
            {editMode ? (
              <StyledTextField
                placeholder="Set Route Name"
                value={routeName}
                onChange={(e) => setRouteName(e.target.value)}
                sx={{
                  "& fieldset": { border: "none" },
                }}
                style={{width:'115px'}}
                disableUnderline={false}
              />
            ) : (
              <Typography3
                active={selectedManagedRoute.find((d) => d?.id === route?.id)}
              >
                {routeName}
              </Typography3>
            )}
            <DotPopper
              setEditMode={setEditMode}
              managed_route={route}
              handleDeleteNew={handleDeleteNew}
            />
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box display={"flex"} alignItems={"center"}>
              <RoutePopper
                address={startAddress}
                setAddress={setStartAddress}
                setEditMode={setEditMode}
              />

              <RoutePopper
                start={false}
                address={endAddress}
                setAddress={setEndAddress}
                setEditMode={setEditMode}
              />
            </Box>
          </Box>

          {String(routeId)?.includes("new") || editMode ? (
            <Box display={"flex"} gap={"4px"} alignItems={"center"}>
              <ContainedButton
                onClick={() => {
                  saveRoute();
                }}
                showIcon={false}
                bgColor={"#7C7C7E"}
                disabled={managedRouteLoading}
              >
                {managedRouteLoading ? translate("Saving") : translate("Save")}
              </ContainedButton>
            </Box>
          ) : (
            <Box display={"flex"} gap={"4px"}>
              <IconButton
                disabled={selectedManagedRoute.find((d) => d?.id === route?.id)}
                onClick={() => handleAdd()}
                sx={{
                  border: "1px solid #5E5E5E",
                  width: "32px",
                  height: "32px",
                }}
              >
                <Add />
              </IconButton>
              <IconButton
                disabled={
                  !selectedManagedRoute.find((d) => d?.id === route?.id)
                }
                onClick={() => handleRemove()}
                sx={{
                  border: "1px solid #5E5E5E",
                  width: "32px",
                  height: "32px",
                }}
              >
                <Remove />
              </IconButton>
            </Box>
          )}
        </Box>
        <Divider />
      </Box>
    </Box>
  );
};

export const RoutePopper = ({
  start = true,
  address,
  setAddress,
  setEditMode,
}) => {
  const {t:translate} = useTranslation()

  const { Locations } = useSelector((state) => state.locationReducer);

  const [route, setRoute] = React.useState(null);

  
console.log('route==>',route)
  useEffect(() => {
    if(address){

      setRoute(address);
    }
  }, [address]);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [search, setSearch] = React.useState("");

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const selectRoute = () => {
    setAddress(route);
    setEditMode(true);
    handleClose();
  };

  return (
    <>
      <Button
        onClick={handleClick}
        endIcon={<Edit fontSize="small" sx={{ fill: "black" ,margin:'0 5px'}} />}
      >
        <Typography
          sx={{
            color: "#B5B5C3",
            textTransform: "none",
            display: "flex",
          }}
        >
          {start ? "" : "|"} {start ? `${translate("start")}` : `${translate("end")}`} {" : "}
          <Tooltip title={route && route?.name ? route?.name : ""}>
           <div>
            <Typography
              component={"span"}
              sx={{ color: "black", display: "flex" }}
            >
              {route
                ? `${route?.name.slice(0, 5)}`
                : start
                ? `Address 1`
                : `Address 2`}{" "}
            </Typography>
            </div>
          </Tooltip>
        </Typography>
      </Button>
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
            padding: "24px 19px 2px 19px",
            width: "259px",
          },
        }}
      >
        <Box>
          <Box display={"flex"} flexDirection={"column"}>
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
              {Locations &&
                Locations.filter((el) =>
                  el?.name.toLowerCase().includes(search.toLowerCase())
                ).map((head) => (
                  <FormControlLabel
                    sx={{}}
                    control={
                      <StyledCheckbox
                        color="primary"
                        isActive={route?.id === head?.id}
                        checked={route?.id === head?.id}
                        onClick={() => {
                          setRoute(head);
                          setAddress(head);
                          setEditMode(true);
                          handleClose();
                        }}
                      />
                    }
                    label={<CheckboxLabel>{head?.name}</CheckboxLabel>}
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
                selectRoute();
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
export const DotPopper = ({ setEditMode, managed_route, handleDeleteNew }) => {
  const anchorElRouteList = React.useRef(null);
  const dispatch = useDispatch();
  const {t:translate} = useTranslation()

  const [openRouteList, setOpenRouteList] = React.useState(false);
  const [route, setRoute] = React.useState(null);

  const handleCloseRoute = (event) => {
    if (
      anchorElRouteList.current &&
      event &&
      anchorElRouteList.current.contains(event.target)
    ) {
      return;
    }

    setOpenRouteList(false);
  };

  const handleClickRouteList = (event) => {
    setOpenRouteList(true);
  };

  const [openDelete, setOpenDelete] = useState(false);

  const handleCloseDeleteModal = (value) => {
    setOpenDelete(false);
  };

  const handleConfirmDelete = () => {
    if (String(managed_route?.id)?.includes("new")) {
      handleDeleteNew(managed_route);
      return;
    }
    dispatch(deleteWorkplanRoutesSave(openDelete));
    setOpenDelete(false);
    handleCloseRoute();
  };

  return (
    <>
      <Box ref={anchorElRouteList} onClick={handleClickRouteList}>
        <CustomDialog
          onClose={handleCloseDeleteModal}
          open={openDelete}
          onConfirm={handleConfirmDelete}
          title={translate("Are you sure you want to delete the policy")+"?"}
        />
        <img
          src={dotsSvg}
          alt="dots"
          style={{ marginLeft: "10px" }}
          type="button"
        />
      </Box>

      <ClickAwayListener onClickAway={handleCloseRoute}>
        <Popper
          open={openRouteList}
          anchorEl={anchorElRouteList?.current}
          transition
          placement="bottom-start"
          sx={{ zIndex: 1700 }}
        >
          {({ TransitionProps }) => (
            <Grow {...TransitionProps} timeout={350}>
              <Box
                sx={{
                  p: 3,
                  bgcolor: "background.paper",
                  boxShadow: "0px 0px 20px 10px rgba(0, 0, 0, 0.05)",
                  borderRadius: "10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "1.3rem",
                  width: "170px",
                }}
              >
                <StyledBox
                  onClick={() => {
                    setEditMode(true);
                    handleCloseRoute();
                  }}
                >
                  {" "}
                  <img src={pencilSvg} alt="icon" />{" "}
                  <Typography>{translate("Edit")}</Typography>
                </StyledBox>
                <StyledBox
                  onClick={() => {
                    setOpenDelete(managed_route);
                    handleCloseRoute();

                  }}
                >
                  {" "}
                  <img src={deleteSvg} alt="icon" />{" "}
                  <Typography>{translate("Delete")}</Typography>
                </StyledBox>
              </Box>
            </Grow>
          )}
        </Popper>
      </ClickAwayListener>
    </>
  );
};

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
