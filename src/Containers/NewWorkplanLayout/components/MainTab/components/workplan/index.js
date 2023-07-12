import { Divider } from "@mui/material";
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

function Filter({
  expand,
  toggleExpand,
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
  newWorkplanMode,
  setNewWorkplanMode,
  favoriteMode,
  setFavoriteMode,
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
  return (
    <Box
      border={"1px solid #EBEBEB"}
      borderRadius={"40px"}
      bgcolor="#EBEBEB"
      p={"7px"}
      boxShadow={"0 0 0 1px rgb(0 0 0 / 4%), 0 8px 16px rgb(0 0 0 / 15%)"}
      display={"flex"}
      alignItems={"center"}
      gridGap={"22px"}
      Destination
    >
      <Where
        expand={expand}
        toggleExpand={toggleExpand}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        handleReset={handleReset}
        selectedCity={stateSelectedCity}
        setSelectedCity={setSelectedCity}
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
      />
      {/*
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
      />
      <Divider className={styles.divider} /> */}
    </Box>
  );
}

export default Filter;
