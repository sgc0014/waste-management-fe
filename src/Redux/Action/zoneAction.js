import axios from "../../axiosConfig.js";
import {
  GET_ALL_ZONE_TYPE_DETAIL,
  GET_ALL_ZONE_DETAIL,
  SUCCESS_ADD_ZONE,
  SUCCESS_DELETE_ZONE,
} from "./types.js";

// Get zone types
export const getZoneTypesList = () => (dispatch) =>
  axios
    .get("/zone/allZoneTypes/")
    .then((response) => dispatch(getAllZoneTypes(response.data)));

export const getAllZoneTypes = (allZoneTypes) => {
  return { type: GET_ALL_ZONE_TYPE_DETAIL, payload: allZoneTypes };
};

// Get zones
export const getZoneList = () => (dispatch) =>
  axios
    .get("/zone/allZones/")
    .then((response) => dispatch(getAllZones(response.data)));

export const getAllZones = (allZones) => {
  return { type: GET_ALL_ZONE_DETAIL, payload: allZones };
};

// save zone
export const saveZone = (data) => (dispatch) =>
  axios
    .post("/zone/addZone/", data)
    .then((response) => dispatch(getZoneCreatedSuccess(response.status)));

export const getZoneCreatedSuccess = (AddedZone) => {
  return { type: SUCCESS_ADD_ZONE, payload: AddedZone };
};

// delete zone
export const deleteZone = (id) => (dispatch) =>
  axios
    .delete("/zone/accessSingleZones/" + id)
    .then((response) => dispatch(getZonedeletedSuccess(response.status)));

export const getZonedeletedSuccess = (AddedZone) => {
  return { type: SUCCESS_DELETE_ZONE, payload: AddedZone };
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: SUCCESS_ADD_ZONE, payload: {} }),
    dispatch({ type: SUCCESS_DELETE_ZONE, payload: {} }),
  ]);
};
