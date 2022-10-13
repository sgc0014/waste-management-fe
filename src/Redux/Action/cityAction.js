import axios from "../../axiosConfig.js";
import {
  GET_ALL_CITIES,
  GET_ADDED_CITIES_RESPONSE,
  GET_DELETED_CITY_RESPONSE,
} from "./types.js";

// Get all cities
export const getAllCities = () => (dispatch) =>
  axios
    .get("/city/allCities/")
    .then((response) => dispatch(getAllCitiesResponse(response.data)));

export const getAllCitiesResponse = (allCities) => {
  return { type: GET_ALL_CITIES, payload: allCities };
};

// save cities
export const addCity = (data) => (dispatch) =>
  axios
    .post("/city/addCity/", data)
    .then((response) => dispatch(getAddedCitiesResponse(response.status)));

export const getAddedCitiesResponse = (addedCities) => {
  return { type: GET_ADDED_CITIES_RESPONSE, payload: addedCities };
};

// delete city
export const deleteCity = (id) => (dispatch) =>
  axios
    .delete(`/city/accessSingleCity/${id}`)
    .then((response) => dispatch(getDeletedCityResponse(response.status)));

export const getDeletedCityResponse = (deletedCities) => {
  return { type: GET_DELETED_CITY_RESPONSE, payload: deletedCities };
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_ADDED_CITIES_RESPONSE, payload: {} }),
    dispatch({ type: GET_DELETED_CITY_RESPONSE, payload: {} }),
  ]);
};
