import axios from "../../axiosConfig.js";
import {
  GET_ALL_CUSTOMERS,
  GET_DELETE_CUSTOMER_RESPONSE,
  GET_DELETE_SELECTED_CUSTOMER_RESPONSE,
  GET_ALL_CUSTOMER_TYPES,
  GET_SUCCESS_ADDED_CUSTOMER,
} from "./types.js";

// Get all customers
export const getAllCustomers = () => (dispatch) =>
  axios
    .get("/user/listCustomers/")
    .then((response) => dispatch(getAllCustomersResponse(response.data)));

export const getAllCustomersResponse = (allCustomers) => {
  return { type: GET_ALL_CUSTOMERS, payload: allCustomers };
};

// Add customer
export const AddCustomer = (data) => (dispatch) =>
  axios
    .post("/user/addCustomer/", data)
    .then((response) => dispatch(getAddCustomerResponse(response.status)));

export const getAddCustomerResponse = (AddedCustomer) => {
  return { type: GET_SUCCESS_ADDED_CUSTOMER, payload: AddedCustomer };
};

// Get all customer types
export const getAllCustomerTypes = () => (dispatch) =>
  axios
    .get("/user/allCustomerType/")
    .then((response) => dispatch(getAllCustomerTypesResponse(response.data)));

export const getAllCustomerTypesResponse = (allCustomerTypes) => {
  return { type: GET_ALL_CUSTOMER_TYPES, payload: allCustomerTypes };
};

// Delete single customer
export const deleteSingleCustomer = (id) => (dispatch) =>
  axios
    .delete(`/user/operateSingleCustomer/${id}/`)
    .then((response) => dispatch(getDeleteCustomerResponse(response.status)));

export const getDeleteCustomerResponse = (SingleCustomer) => {
  return { type: GET_DELETE_CUSTOMER_RESPONSE, payload: SingleCustomer };
};

// Delete all customer
export const deleteSelectedCustomers = (id) => (dispatch) =>
  axios
    .delete(`/user/deleteSelectedCustomer/${id}/`)
    .then((response) => dispatch(getDeletedCustomerResponse(response.status)));

export const getDeletedCustomerResponse = (SingleCustomer) => {
  return {
    type: GET_DELETE_SELECTED_CUSTOMER_RESPONSE,
    payload: SingleCustomer,
  };
};

export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_DELETE_CUSTOMER_RESPONSE, payload: {} }),
    dispatch({ type: GET_DELETE_SELECTED_CUSTOMER_RESPONSE, payload: {} }),
    dispatch({ type: GET_SUCCESS_ADDED_CUSTOMER, payload: {} }),
  ]);
};
