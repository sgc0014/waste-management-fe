import axios from "../../axiosConfig.js";
import {
  GET_ALL_CONTRACTS,
  GET_SUCCESS_ADD_CONTRACT,
  GET_SUCCESS_INVITED_CONTRACT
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
    .then((response) => dispatch(getContractAddedResponse(response)));

export const getContractAddedResponse = (ContractAddedResponse) => {
  return { type: GET_SUCCESS_ADD_CONTRACT, payload: {status: ContractAddedResponse.status, data: ContractAddedResponse.data} };
};

// Invite user member
export const InviteContractMember = (data) => (dispatch) =>
  axios
    .post("/contract/inviteContractUsers/", data)
    .then((response) => dispatch(getContractInvitedResponse(response.status)));

export const getContractInvitedResponse = (ContractInvitedResponse) => {
  return { type: GET_SUCCESS_INVITED_CONTRACT, payload: ContractInvitedResponse};
};

//Initial Values
export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_SUCCESS_ADD_CONTRACT, payload: {} }),
    dispatch({ type: GET_SUCCESS_INVITED_CONTRACT, payload: {}})
  ]);
};