import axios from "../../axiosConfig.js";

import { ADD_DRIVER, EDIT_DRIVER, DELETE_DRIVER, GET_ALL_DRIVER, GET_SINGLE_DRIVER } from "../Action/types"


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

// GET SINGLE DRIVER

export const getSingleLocationGroup = (id) => (dispatch) =>
    axios
        .get("/location/accessSingleLocationGroup/" + id + "/")
        .then((response) => dispatch(getSingleLocationGroupDetail(response.data)));

export const getSingleLocationGroupDetail = (SingleLocationGroup) => {
    return {
        type: GET_SINGLE_LOCATION_GROUP_DETAIL,
        payload: SingleLocationGroup,
    };
};

export const getSingleDriver = (id) => (dispatch) => {
    axios.get("/fleet/accessSingleDriver/" + id + "/").then((response) => dispatch(getSingleDriverDetails(response.data)));
}

export const getSingleDriverDetails = (singleDriverDetails) => {
    return { type: GET_SINGLE_DRIVER, payload: singleDriverDetails }
}


//Initial Values
export const setInitialVal = () => (dispatch) => {
    return Promise.all([
        dispatch({ type: ADD_DRIVER, payload: {} }),
        dispatch({ type: GET_ALL_DRIVER, payload: {} }),
    ]);
};

