import axios from "../../axiosConfig.js";
import { GET_ALL_ZONE_TYPE_DETAIL, GET_ALL_ZONE_DETAIL } from "./types.js";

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
