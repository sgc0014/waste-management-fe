import axios from "../../axiosConfig.js";
import {
  GET_ALL_VEHICLES,
  GET_ALL_VEHICLE_TYPES,
  GET_SUCCESS_ADDED_VEHICLE,
  GET_ALL_VEHICLE_GROUPS,
  GET_SINGLE_VEHICLE,
  GET_SUCCESS_SINGLE_VEHICLE_UPDATE,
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

// Get single vehicle
export const getSingleVehicle = (id) => (dispatch) =>
  axios
    .get(`/fleet/accessSingleVehicle/${id}`)
    .then((response) => dispatch(getSingleVehicleResponse(response.data)));

export const getSingleVehicleResponse = (SingleVehicle) => {
  return { type: GET_SINGLE_VEHICLE, payload: SingleVehicle };
};

// Update single vehicle
export const updateVehicle = (data, id) => (dispatch) =>
  axios
    .put(`/fleet/accessSingleVehicle/${id}`, data)
    .then((response) =>
      dispatch(getSingleVehicleUpdateResponse(response.status))
    );

export const getSingleVehicleUpdateResponse = (SingleVehicle) => {
  return { type: GET_SUCCESS_SINGLE_VEHICLE_UPDATE, payload: SingleVehicle };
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
    dispatch({ type: GET_SUCCESS_SINGLE_VEHICLE_UPDATE, payload: {} }),
  ]);
};
