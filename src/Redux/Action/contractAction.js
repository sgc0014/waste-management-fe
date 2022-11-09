import axios from "../../axiosConfig.js";
import {
  GET_ALL_CONTRACTS,
  GET_SUCCESS_ADD_CONTRACT,
  GET_SUCCESS_INVITED_CONTRACT,
  SHOW_ADD_NEW_CONTRACT,
  GET_SUCCESS_CONTRACT_GENERAL_SETTING,
  GET_SUCCESS_GET_CONTRACT,
  GET_SUCCESS_GET_SERVICE_LEVEL,
  GET_SUCCESS_GET_SERVICES,
  GET_SUCCESS_CONTRACT_MAP_COVERAGE,
  SHOW_CURRENT_CONTRACT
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
  return { type: GET_SUCCESS_ADD_CONTRACT, payload: { status: ContractAddedResponse.status, data: ContractAddedResponse.data } };
};

// Get contract
export const GetContract = (id) => (dispatch) =>
  axios
    .get(`/contract/accessSingleContract/${id}`)
    .then((response) => dispatch(getContractResponse(response)));

export const getContractResponse = (ContractAddedResponse) => {
  return { type: GET_SUCCESS_GET_CONTRACT, payload: ContractAddedResponse.data };
};

// Get contract
export const GetServiceLevel = () => (dispatch) =>
  axios
    .get(`/contract/allServiceLevelAgreement/`)
    .then((response) => dispatch(getServiceLeveResponse(response)));

export const getServiceLeveResponse = (ContractAddedResponse) => {
  return { type: GET_SUCCESS_GET_SERVICE_LEVEL, payload: ContractAddedResponse.data };
};

// Get contract
export const GetServices = () => (dispatch) =>
  axios
    .get(`/contract/allServices/`)
    .then((response) => dispatch(getServicesResponse(response)));

export const getServicesResponse = (ContractAddedResponse) => {
  return { type: GET_SUCCESS_GET_SERVICES, payload: ContractAddedResponse.data };
};

// Invite user member
export const InviteContractMember = (data, index) => (dispatch) =>
  axios
    .post(index === 0 ? "/contract/inviteContractCustomerAdmin/" : "/contract/inviteContractUsers/", data)
    .then((response) => dispatch(getContractInvitedResponse(response.status)));

export const getContractInvitedResponse = (ContractInvitedResponse) => {
  return { type: GET_SUCCESS_INVITED_CONTRACT, payload: ContractInvitedResponse };
};

// Invite user member
export const AddContractGeneralSetting = (data) => (dispatch) =>
  axios
    .post("/contract/addGeneralSetting/", data)
    .then((response) => dispatch(getAddedContractGeneralSettingResponse(response.status)));

export const getAddedContractGeneralSettingResponse = (ContractInvitedResponse) => {
  return { type: GET_SUCCESS_CONTRACT_GENERAL_SETTING, payload: ContractInvitedResponse };
};

// save address coverage
export const AddContractMapCoverage = (data) => (dispatch) =>
  axios
    .post("/contract/addMapCoverage/", data)
    .then((response) => dispatch(getAddedContractCoverageResponse(response.status)));

export const getAddedContractCoverageResponse = (ContractInvitedResponse) => {
  return { type: GET_SUCCESS_CONTRACT_MAP_COVERAGE, payload: ContractInvitedResponse };
};

export const AddNewContract = (show) => (dispatch) =>
  dispatch({ type: SHOW_ADD_NEW_CONTRACT, payload: show });

export const ShowCurrentContract = (show) => (dispatch) =>
  dispatch({ type: SHOW_CURRENT_CONTRACT, payload: show });

//Initial Values
export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_SUCCESS_ADD_CONTRACT, payload: {} }),
    dispatch({ type: GET_SUCCESS_INVITED_CONTRACT, payload: {} }),
    dispatch({ type: GET_SUCCESS_CONTRACT_GENERAL_SETTING, payload: {} }),
    dispatch({ type: GET_SUCCESS_CONTRACT_MAP_COVERAGE, payload: {} })
  ]);
};