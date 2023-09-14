import { Button, Tab, Tabs, Typography, styled } from "@mui/material";
import { Box } from "@mui/system";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import SaveWorkplanModal from "../../../../Components/SaveWorkplan";
import {
  saveWorkplanSave,
  setWorkplanAllFilter,
} from "../../../../Redux/Action/workplanAction";
import Filter from "./components/workplan";
import Compare from "./components/compare";
import { translate } from "@/helpers/common";
import { CheckIsItAccessible } from "@/Helper";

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

function MainTab({
  toggleExpand,
  expand,
  activeTab,
  setActiveTab,
  stateSelectedCity,
  setSelectedCity,
  stateSelectedZone,
  setSelectedZone,
  stateSelectedSite,
  setSelectedSite,
  stateSelectedRegion,
  setSelectedRegion,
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
  setExpand,
  enableEdit,
  previewMode,
  visited,
}) {
  const [openFavModal, setOpenFavModal] = React.useState(false);

  const dispatch = useDispatch();
  const router = useLocation();
  const { selectedWorkplan } = useSelector((state) => state.workplanReducer);

  const handleFavorite = () => {
    setOpenFavModal(true);
    toggleExpand();
  };

  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [tabValue, setTabValue] = React.useState(0);

  const handleClickAssign = (event) => {
    if (expand) {
      toggleExpand();
    }
    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? "transition-popper" : undefined;

  const handleSaveWorkplan = (type = "workplan") => {
    dispatch(
      saveWorkplanSave(null, () => {
        toast.success(
          type === "workplan"
            ? selectedWorkplan
              ? "Workplan updated successfully."
              : "Workplan created successfully."
            : "Workplan assigned successfully."
        );
        setOpenFavModal(false);

        if (type === "assign") {
          setOpen(false);
        }
      })
    );
  };

  const [newWorkplanMode, setNewWorkplanMode] = useState(false);
  const [favoriteMode, setFavoriteMode] = useState(false);
  const location = useLocation();

  return (
    <Box display={"flex"} flexDirection={"column"} gridGap={"26px"}>
      <Box
        display={"flex"}
        justifyContent={"start"}
        gridGap={"32px"}
        width={"100%"}
        color={"#000"}
        pl={"28px"}
      >
        <Tabs
          value={tabValue}
          onChange={(e, value) => {
            if (CheckIsItAccessible("add", "workplan")) {
              setTabValue(value);

              setExpand(true);
              setActiveTab("where");
            } else {
              toast.error('You do not have permission to create the workplan')

            }

          }}
          textColor="inherit"
          indicatorColor="inherit"
          TabIndicatorProps={{ style: { backgroundColor: "#000" } }}
        >
          <Tab
            label={
              selectedWorkplan ? (
                selectedWorkplan?.name
              ) : (
                <Typography sx={{ fontWeight: "400" }} fontSize={"16px"}>
                  {" "}
                  {translate("CREATE WORKPLAN")}
                </Typography>
              )
            }
            color="black"
          />
        </Tabs>
      </Box>
      <ToastContainer />
      <SaveWorkplanModal
        handleSaveWorkplan={handleSaveWorkplan}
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
            setExpand={setExpand}
            toggleExpand={toggleExpand}
            stateSelectedCity={stateSelectedCity}
            setSelectedCity={setSelectedCity}
            stateSelectedZone={stateSelectedZone}
            stateSelectedSite={stateSelectedSite}
            setSelectedSite={setSelectedSite}
            stateSelectedRegion={stateSelectedRegion}
            setSelectedRegion={setSelectedRegion}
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
            newWorkplanMode={newWorkplanMode}
            setNewWorkplanMode={setNewWorkplanMode}
            favoriteMode={favoriteMode}
            setFavoriteMode={setFavoriteMode}
            enableEdit={enableEdit}
            previewMode={previewMode}
            visited={visited}
          />
        </Box>
      </div>
    </Box>
  );
}

export default MainTab;
