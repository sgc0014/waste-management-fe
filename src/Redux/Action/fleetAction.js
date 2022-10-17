import axios from "../../axiosConfig.js";
import {
  GET_ALL_VEHICLES,
  GET_ALL_VEHICLE_TYPES,
  GET_SUCCESS_ADDED_VEHICLE,
  GET_ALL_VEHICLE_GROUPS,
} from "./types.js";

// Get all vehicles
export const getAllVehicles = () => (dispatch) =>
  axios
    .get("/fleet/allVehicles/")
    .then((response) => dispatch(getAllVehiclesResponse(response.data)));

export const getAllVehiclesResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLES, payload: allVehicles };
};

// Get all vehicle groups
export const getAllVehicleGroups = () => (dispatch) =>
  axios
    .get("/fleet/allVehicleGroup/")
    .then((response) => dispatch(getAllVehicleGroupsResponse(response.data)));

export const getAllVehicleGroupsResponse = (allVehicleGroups) => {
  return { type: GET_ALL_VEHICLE_GROUPS, payload: allVehicleGroups };
};

// Get all vehicle types
export const getAllVehicleTypes = () => (dispatch) =>
  axios
    .get("/fleet/VehicleTypes/")
    .then((response) => dispatch(getAllVehicleTypesResponse(response.data)));

export const getAllVehicleTypesResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLE_TYPES, payload: allVehicles };
};

// Add vehcile
export const AddVehicle = (data) => (dispatch) =>
  axios
    .post("/fleet/addVehicle/", data)
    .then((response) => dispatch(getAddVehicleResponse(response)))
    .catch((e) => dispatch(getAddVehicleErrorResponse(e.response)));

export const getAddVehicleResponse = (AddedVehicle) => {
  return {
    type: GET_SUCCESS_ADDED_VEHICLE,
    payload: { status: AddedVehicle.status, data: AddedVehicle.data },
  };
};

export const getAddVehicleErrorResponse = (AddedVehicle) => {
  return {
    type: GET_SUCCESS_ADDED_VEHICLE,
    payload: { status: AddedVehicle.status, data: AddedVehicle.data?.detail },
  };
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_SUCCESS_ADDED_VEHICLE, payload: {} }),
  ]);
};
