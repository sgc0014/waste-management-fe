import axios from "../../axiosConfig.js";
import {
  GET_ALL_LOCATION_DETAIL,
  GET_ALL_LOCATION_GROUP_DETAIL,
  SUCCESS_ADD_LOCATION_GROUP,
  GET_ALL_LOCATION_TYPE_DETAIL,
  SUCCESS_ADD_LOCATION_TYPE,
  SUCCESS_ADD_LOCATION_TO_GROUP,
} from "./types.js";

export const getLocationDetail = () => (dispatch) =>
  axios
    .get("/location/allLocations/")
    .then((response) => dispatch(getAllLocation(response.data)));

export const getAllLocation = (allLocation) => {
  return { type: GET_ALL_LOCATION_DETAIL, payload: allLocation };
};

// Get location group lists
export const getLocationGroupsList = () => (dispatch) =>
  axios
    .get("/location/allLocationGroups/")
    .then((response) => dispatch(getAllLocationGroups(response.data)));

export const getAllLocationGroups = (allLocationGroups) => {
  return { type: GET_ALL_LOCATION_GROUP_DETAIL, payload: allLocationGroups };
};

// Get location types
export const getLocationTypesList = () => (dispatch) =>
  axios
    .get("/location/allLocationTypes/")
    .then((response) => dispatch(getAllLocationTypes(response.data)));

export const getAllLocationTypes = (allLocationTypes) => {
  return { type: GET_ALL_LOCATION_TYPE_DETAIL, payload: allLocationTypes };
};

// save location to group
export const saveLocationToGroup = (data) => (dispatch) =>
  axios
    .post(
      "/location/addLocationToGroup/" +
        data.locationId +
        "/" +
        data.groupId +
        "/"
    )
    .then((response) => dispatch(getSavedLocationToGroup(response.data)));

export const getSavedLocationToGroup = (AddedGroup) => {
  return { type: SUCCESS_ADD_LOCATION_TO_GROUP, payload: AddedGroup };
};

// save location type
export const saveLocationType = (data) => (dispatch) =>
  axios
    .post("/location/addLocationType/", data)
    .then((response) => dispatch(getSavedLocationType(response.data)));

export const getSavedLocationType = (AddedGroup) => {
  return { type: SUCCESS_ADD_LOCATION_TYPE, payload: AddedGroup };
};

// save group
export const saveLocationGroup = (data) => (dispatch) =>
  axios
    .post("/location/addLocationGroup/", data)
    .then((response) => dispatch(getSavedLocationGroup(response.data)));

export const getSavedLocationGroup = (AddedLocationGroup) => {
  return { type: SUCCESS_ADD_LOCATION_GROUP, payload: AddedLocationGroup };
};

export const setInitialVal = () => (dispatch) =>
  dispatch(
    { type: SUCCESS_ADD_LOCATION_TYPE, payload: {} },
    { type: SUCCESS_ADD_LOCATION_TO_GROUP, payload: {} },
    { type: SUCCESS_ADD_LOCATION_GROUP, payload: {} }
  );
