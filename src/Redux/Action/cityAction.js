import axios from "../../axiosConfig.js";
import { GET_ALL_CITIES } from "./types.js";

// Get all cities
export const getAllCities = () => (dispatch) =>
  axios
    .get("/city/allCities/")
    .then((response) => dispatch(getAllCitiesResponse(response.data)));

export const getAllCitiesResponse = (allCities) => {
  return { type: GET_ALL_CITIES, payload: allCities };
};
