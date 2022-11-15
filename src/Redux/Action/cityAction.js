import axios from "../../axiosConfig.js";
import {
  GET_ALL_CITIES,
  GET_ADDED_CITIES_RESPONSE,
  GET_DELETED_CITY_RESPONSE,
  GET_CITY_DETAILS,
  GET_CITY_CONTACTS,
  GET_CITY_VEHICLE,
  POST_ADD_CITY_CONTACT,
  PUT_UPDATE_CITY_CONTACT,
  DELETE_CITY_CONTACT,
} from "./types.js";

// Get one city details
export const getCityDetails = (id) => dispatch =>
  axios.get(`city/accessSingleCity/${id}`)
    .then((response) => dispatch(getCityDetailsResponse(response.data)))

export const getCityDetailsResponse = (city) => {
  return { type: GET_CITY_DETAILS, payload: city };
};

// Get one city contacts
export const getCityContacts = (id) => dispatch =>
  axios.get(`city/allContactsByCity/${id}`)
    .then((response) => dispatch(getCityContactsResponse(response.data)))

export const getCityContactsResponse = (contacts) => {
  return { type: GET_CITY_CONTACTS, payload: contacts };
};

// Get one city customers
// export const getCityCustomers = (id) => dispatch =>
//   axios.get(`city/allCustomersByCity/${id}`)
//     .then((response) => dispatch(getCityCustomersResponse(response.data)))

// export const getCityCustomersResponse = (customers) => {
//   return { type: GET_CITY_CUSTOMERS, payload: customers };
// };

// Get one city Vehicle
export const getCityVehicles = (id) => dispatch =>
  axios.get(`city/allVehiclesByCity/${id}`)
    .then((response) => dispatch(getCityVehiclesResponse(response.data)))

export const getCityVehiclesResponse = (Vehicles) => {
  return { type: GET_CITY_VEHICLE, payload: Vehicles };
};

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
    .then((response) => dispatch(getAddedCitiesResponse(response)))
    .catch((error) => dispatch(getAddedCitiesResponse(error.response)))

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

// Add City Contact
export const postAddCityContact = (data) => (dispatch) =>
  axios
    .post("city/addContact/", data)
    .then((response) => dispatch(postAddCityContactResponse(response)));

const postAddCityContactResponse = (addedContactRes) => {
  return { type: POST_ADD_CITY_CONTACT, payload: addedContactRes };
};

// Update City Contact
export const putUpdateCityContact = (id, data) => (dispatch) =>
  axios
    .put(`/city/accessSingleContact/${id}`, data)
    .then((response) => dispatch(putUpdateCityContactResponse(response)));

const putUpdateCityContactResponse = (updatedContactRes) => {
  return { type: PUT_UPDATE_CITY_CONTACT, payload: updatedContactRes };
};

// Delete City Contact
export const deleteCityContact = (id) => (dispatch) =>
  axios
    .delete(`/city/accessSingleContact/${id}`)
    .then((response) => dispatch(deleteCityContactResponse(response)));

const deleteCityContactResponse = (deletedContactRes) => {
  return { type: DELETE_CITY_CONTACT, payload: deletedContactRes };
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_ADDED_CITIES_RESPONSE, payload: {} }),
    dispatch({ type: GET_DELETED_CITY_RESPONSE, payload: {} }),
  ]);
};
