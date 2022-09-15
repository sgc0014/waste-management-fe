import axios from "../../axiosConfig.js";
import { GET_ALL_VEHICLES } from "./types.js";

// Get all vehicles
export const getAllVehicles = () => (dispatch) =>
  axios
    .get("/fleet/allVehicles/")
    .then((response) => dispatch(getAllVehiclesResponse(response.data)));

export const getAllVehiclesResponse = (allVehicles) => {
  return { type: GET_ALL_VEHICLES, payload: allVehicles };
};
