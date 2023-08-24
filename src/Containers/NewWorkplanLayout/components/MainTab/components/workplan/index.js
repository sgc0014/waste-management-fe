import { Divider, Fade, IconButton, Typography, Zoom } from "@mui/material";
import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import What from "./What";
import When from "./When";
import Where from "../Where";
import styles from "../../../../layout.module.css";
import { useDispatch, useSelector } from "react-redux";
import { resetWorkplanFilter } from "../../../../../../Redux/Action/workplanAction";
import { useLocation } from "react-router-dom";
import moment from "moment";
import Whom from "./Whom";

import charger from "@/assets/images/charger.svg";
import { setWorkplanAllFilter } from "@/Redux/Action/workplanAction";
import { translate } from "@/helpers/common";

function Filter({
  expand,
  toggleExpand,
  activeTab,
  setActiveTab,
  setExpand,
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
  newWorkplanMode,
  setNewWorkplanMode,
  favoriteMode,
  setFavoriteMode,
  enableEdit,
  previewMode,
  visited,
}) {
  const dispatch = useDispatch();
  const {
    selectedCity,
    selectedZone,
    selectedVechile,
    selectedRange,
    selectedDate,
    selectedMeasures,
    isFlexible,
    isDynamicDate,
  } = useSelector((state) => state.workplanReducer);

  const router = useLocation();

  useEffect(() => {
    setSelectedCity(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    setSelectedZone(selectedZone);
  }, [selectedZone]);

  useEffect(() => {
    setSelectedRegion(stateSelectedRegion);
  }, [stateSelectedRegion]);

  useEffect(() => {
    setSelectedSite(stateSelectedSite);
  }, [stateSelectedSite]);

  useEffect(() => {
    setSelectedVechile(selectedVechile);
  }, [selectedVechile]);

  useEffect(() => {
    setStateSelectedRange(selectedRange);
  }, [selectedRange]);

  useEffect(() => {
    setStateSelectedDate(selectedDate);
  }, [selectedDate]);

  useEffect(() => {
    setSelectedMeasure(selectedMeasures);
  }, [selectedMeasures]);

  useEffect(() => {
    setStateIsFlexible(isFlexible);
  }, [isFlexible]);

  useEffect(() => {
    setStateIsDynamicDate(isDynamicDate);
  }, [isDynamicDate]);

  const handleReset = () => {
    dispatch(resetWorkplanFilter(router));
    toggleExpand();
  };

  const [enableFilterMode, setEnableFilterMode] = useState(false);

  const handleHide = () => {
    dispatch(
      setWorkplanAllFilter({
        previewMode: false,
      })
    );
    handleReset();
    // toggleExpand()
    setActiveTab(null);
  };

  return (
    <Box
      border={"1px solid #EBEBEB"}
      borderRadius={"40px"}
      bgcolor="#EBEBEB"
      position={"relative"}
      boxShadow={"0 0 0 1px rgb(0 0 0 / 4%), 0 8px 16px rgb(0 0 0 / 15%)"}
      minHeight={"65px"}
      minWidth={"433px"}
      onMouseEnter={() => setEnableFilterMode(true)}
      onMouseLeave={() => setEnableFilterMode(false)}
      style={{ pointerEvents: enableEdit || previewMode ? "none" : "auto" }}
      sx={{
        "&:after": {
          content: '""',
          position: "absolute",
          left: "0",
          top: "0",
          width: "100%",
          height: "100%",
          backgroundColor: "white",
          opacity: enableEdit || previewMode ? 0.7 : 0,
          pointerEvents: "none",
          borderRadius: "40px",
        },
      }}
    >
      {enableFilterMode || activeTab !== null || expand ? (
        <Fade in={true}>
          <Box
            p={"7px"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"end"}
            gridGap={"22px"}
            Destination
            cursor={"pointer"}
            width={"100%"}
            height={"100%"}
            sx={{ transition: "all .5s" }}
          >
            <Where
              expand={expand}
              toggleExpand={toggleExpand}
              activeTab={activeTab}
              setExpand={setExpand}
              setActiveTab={setActiveTab}
              handleReset={handleReset}
              selectedCity={stateSelectedCity}
              setSelectedCity={setSelectedCity}
              stateSelectedSite={stateSelectedSite}
              setSelectedSite={setSelectedSite}
              stateSelectedRegion={stateSelectedRegion}
              setSelectedRegion={setSelectedRegion}
              selectedZone={stateSelectedZone}
              setSelectedZone={setSelectedZone}
              selectedVechile={stateSelectedVechile}
              setSelectedVechile={setSelectedVechile}
              selectedLocation={stateSelectedLocation}
              setSelectedLocation={setSelectedLocation}
              newWorkplanMode={newWorkplanMode}
              setNewWorkplanMode={setNewWorkplanMode}
              favoriteMode={favoriteMode}
              setFavoriteMode={setFavoriteMode}
              enableEdit={enableEdit}
              handleFilter={handleFilter}
              visited={visited}
            />
            <Divider className={styles.divider} />

            <When
              expand={expand}
              toggleExpand={toggleExpand}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              handleReset={handleReset}
              stateSelectedDate={stateSelectedDate}
              setStateSelectedDate={setStateSelectedDate}
              stateSelectedRange={stateSelectedRange}
              setStateSelectedRange={setStateSelectedRange}
              stateIsFlexible={stateIsFlexible}
              setStateIsFlexible={setStateIsFlexible}
              setStateIsDynamicDate={setStateIsDynamicDate}
              stateIsDynamicDate={stateIsDynamicDate}
              newWorkplanMode={newWorkplanMode}
              setNewWorkplanMode={setNewWorkplanMode}
              favoriteMode={favoriteMode}
              setFavoriteMode={setFavoriteMode}
              enableEdit={enableEdit}
              visited={visited}
            />
            <Divider className={styles.divider} />

            <What
              expand={expand}
              toggleExpand={toggleExpand}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              handleReset={handleReset}
              stateSelectedDate={stateSelectedDate}
              setStateSelectedDate={setStateSelectedDate}
              stateSelectedRange={stateSelectedRange}
              setStateSelectedRange={setStateSelectedRange}
              selectedCity={stateSelectedCity}
              selectedZone={stateSelectedZone}
              selectedVechile={stateSelectedVechile}
              setSelectedVechile={setSelectedVechile}
              stateSelectedMeasure={stateSelectedMeasure}
              setSelectedMeasure={setSelectedMeasure}
              stateGroupBy={stateGroupBy}
              setStateGroupBy={setStateGroupBy}
              newWorkplanMode={newWorkplanMode}
              setNewWorkplanMode={setNewWorkplanMode}
              favoriteMode={favoriteMode}
              setFavoriteMode={setFavoriteMode}
              handleFilter={handleFilter}
              enableEdit={enableEdit}
              visited={visited}
            />
            <Divider className={styles.divider} />

            <Whom
              expand={expand}
              toggleExpand={toggleExpand}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              handleReset={handleReset}
              stateSelectedDate={stateSelectedDate}
              setStateSelectedDate={setStateSelectedDate}
              stateSelectedRange={stateSelectedRange}
              setStateSelectedRange={setStateSelectedRange}
              stateIsFlexible={stateIsFlexible}
              setStateIsFlexible={setStateIsFlexible}
              setStateIsDynamicDate={setStateIsDynamicDate}
              stateIsDynamicDate={stateIsDynamicDate}
              newWorkplanMode={newWorkplanMode}
              setNewWorkplanMode={setNewWorkplanMode}
              favoriteMode={favoriteMode}
              setFavoriteMode={setFavoriteMode}
              enableEdit={enableEdit}
              visited={visited}
            />
          </Box>
        </Fade>
      ) : (
        <Zoom in={true}>
          <Box
            p={"7px"}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"end"}
            gridGap={"22px"}
            Destination
            cursor={"pointer"}
            width={"100%"}
            height={"65px"}
            paddingRight={"15px"}
            sx={{ transition: "all .5s" }}
          >
            <Typography fontSize={"16px"} sx={{ color: "#181C32", flex: 1 }}>
              {translate("+ Create New Workplan")}
            </Typography>
            <IconButton
              onClick={handleHide}
              sx={{
                background:
                  "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), #7239EA",
              }}
            >
              <img src={charger} alt={"charger"} />
            </IconButton>
          </Box>
        </Zoom>
      )}
    </Box>
  );
}

export default Filter;
