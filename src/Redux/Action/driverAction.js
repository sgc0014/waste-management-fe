import axios from "../../axiosConfig.js";

import { ADD_DRIVER, EDIT_DRIVER, DELETE_DRIVER, GET_ALL_DRIVER } from "../Action/types"


//ADD NEW DRIVER
export const saveDriver = (data) => (dispatch) =>
    axios
        .post("/fleet/AddDriver/", data)
        .then((response) => { return console.log("response", response), dispatch(getSavedDriver(response.status)) });

export const getSavedDriver = (AddedDriver) => {
    return { type: ADD_DRIVER, payload: AddedDriver };
};



//GET ALL DRIVERS

export const getDrivers = () => (dispatch) =>
    axios
        .get("/fleet/allDriver/")
        .then((response) => dispatch(getAllDrivers(response.data)));

export const getAllDrivers = (allDrivers) => {
    console.log("#### getAllDrivers", allDrivers)
    return { type: GET_ALL_DRIVER, payload: allDrivers };
};


export const setInitialVal = () => (dispatch) => {
    return Promise.all([
        dispatch({ type: ADD_DRIVER, payload: {} }),
        dispatch({ type: GET_ALL_DRIVER, payload: {} }),
    ]);
};