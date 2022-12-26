import axios from "../../axiosConfig.js";

import {
  UPDATE_DRIVER,
  DELETE_DRIVER,
  GET_ALL_DRIVER,
  GET_SINGLE_DRIVER,
  DELETE_SELECTED_DRIVER,
  ADD_DRIVER_REQUEST,
  ADD_DRIVER_ERROR,
  ADD_DRIVER_SUCCESS,
} from "../Action/types";

//ADD NEW DRIVER

const addNewDriverRequest = () => ({
  type: ADD_DRIVER_REQUEST,
});

const addNewDriverError = (error) => ({
  type: ADD_DRIVER_ERROR,
  addNewDriverError: error,
});

const addNewVehicleSucess = (response) => ({
  type: ADD_DRIVER_SUCCESS,
  addNewVehicleSucess: response,
});

export const saveDriver = (data) => (dispatch) => {
  dispatch(addNewDriverRequest())
  axios.post("/fleet/AddDriver/", data).then((response) => {
    if (response.status === 200 || response.status === 201) {
      dispatch(addNewVehicleSucess(response));
    } else dispatch(addNewDriverError(response))
  }).catch((error) => dispatch(addNewDriverError(error.response)))
};

//GET ALL DRIVERS
export const getDrivers = (page, page_size, queryString = "", searchString = "") => (dispatch) =>
  axios
    .get(`/fleet/allDriver/?` + queryString + (searchString ? `&q=${searchString}` : ``) + ((page && page_size) ? `&page=${page}&page_size=${page_size}` : ``))
    .then((response) => dispatch(getAllDrivers(response.data)));

export const getAllDrivers = (allDrivers) => {
  return { type: GET_ALL_DRIVER, payload: allDrivers };
};

// GET SINGLE DRIVER

export const getSingleDriver = (id) => (dispatch) => {
  axios
    .get("/fleet/accessSingleDriver/" + id)
    .then((response) => dispatch(getSingleDriverDetails(response.data)));
};

export const getSingleDriverDetails = (singleDriverDetails) => {
  return { type: GET_SINGLE_DRIVER, payload: singleDriverDetails };
};

// Delete Driver by id
export const deleteSingleDriver = (id) => (dispatch) =>
  axios
    .delete(`fleet/accessSingleDriver/${id}`)
    .then((response) => dispatch(getDeletedSingleDriver(response.status)));

export const getDeletedSingleDriver = (deletedDriver) => {
  return { type: DELETE_DRIVER, payload: deletedDriver };
};

// Delete Driver by id
export const deleteMultipleDriver = (id) => (dispatch) =>
  axios
    .delete(`fleet/deleteSelectedDriver/${id}`)
    .then((response) => dispatch(getDeletedSelectedDriver(response.status)));

export const getDeletedSelectedDriver = (deletedDriver) => {
  return { type: DELETE_SELECTED_DRIVER, payload: deletedDriver };
};

//Update Driver by id

export const updateSingleDriver = (id, data) => (dispatch) =>
  axios
    .put(`fleet/accessSingleDriver/${id}`, data)
    .then((response) => dispatch(updateSingleDriverData(response.status)));

export const updateSingleDriverData = (updatedDriver) => {
  return { type: UPDATE_DRIVER, payload: updatedDriver };
};

//Initial Values
export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_ALL_DRIVER, payload: {} }),
    dispatch({ type: GET_SINGLE_DRIVER, payload: {} }),
    dispatch({ type: UPDATE_DRIVER, payload: {} }),
    dispatch({ type: DELETE_SELECTED_DRIVER, payload: {} }),
  ]);
};
