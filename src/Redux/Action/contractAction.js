import axios from "../../axiosConfig.js";
import {
  GET_ALL_CONTRACTS,
  GET_SUCCESS_ADD_CONTRACT
} from "./types.js";

// Get zone types
export const getAllContracts = () => (dispatch) =>
  axios
    .get("/contract/allContracts/")
    .then((response) => dispatch(getAllContractsResponse(response.data)));

export const getAllContractsResponse = (allZoneTypes) => {
  return { type: GET_ALL_CONTRACTS, payload: allZoneTypes };
};

// Add contract
export const AddContract = (data) => (dispatch) =>
  axios
    .post("/contract/addContract/", data)
    .then((response) => dispatch(getContractAddedResponse(response.status)));

export const getContractAddedResponse = (ContractAddedResponse) => {
  return { type: GET_SUCCESS_ADD_CONTRACT, payload: ContractAddedResponse };
};

//Initial Values
export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_SUCCESS_ADD_CONTRACT, payload: {} }),
  ]);
};