import axios from "../../axiosConfig.js";
import { GET_ALL_VEHICLES, GET_ALL_VEHICLE_TYPES } from "./types.js";

// Get all vehicles
export const getAllVehicles = () => (dispatch) =>
  axios
    .get("/fleet/allVehicles/")
    .then((response) => dispatch(getAllVehiclesResponse(response.data)));

export const getAllVehiclesResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLES, payload: allVehicles };
};

// Get all vehicle types
export const getAllVehicleTypes = () => (dispatch) =>
  axios
    .get("/fleet/VehicleTypes/")
    .then((response) => dispatch(getAllVehicleTypesResponse(response.data)));

export const getAllVehicleTypesResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLE_TYPES, payload: allVehicles };
};
