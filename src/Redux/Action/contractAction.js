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
  CONTRACT_ACTION_TYPE,
  GET_INVITED_CUSTOMER_ADMIN_BY_CONTRACT,
  GET_INVITED_CUSTOMER_USER_BY_CONTRACT,
  GET_INVITED_SERVICE_PROVIDER_BY_CONTRACT,
  GET_INVITED_SERVICE_PROVIDER_ADMIN_BY_CONTRACT,
  GET_GENERAL_SETTINGS_BY_CONTRACT,
  GET_MAP_COVERAGE_BY_CONTRACT,
  GET_SUCCESS_UPDATE_CONTRACT,
  GET_SUCCESS_UPDATE_CONTRACT_GENERAL_SETTING,
  SHOW_CURRENT_CONTRACT,
  GET_SUCCESS_UPDATE_MAP_COVERAGE,
  GET_MY_CONTRACT_DETAILS,
  GET_COUNTRY_DATA,
  DELETE_SINGLE_CONTRACT,
  GET_REQUEST_GET_CONTRACT,
  DELETE_SINGLE_CONTRACT_REQUEST,
  SHOW_LOADER,
  GET_SUCCESS_INVITED_CONTRACT_ADMIN,
  SUCCESS_UPDATED_INVITED_SERVICE_PROVIDER_BY_CONTRACT,
  SUCCESS_UPDATED_INVITED_SERVICE_PROVIDER_ADMIN_BY_CONTRACT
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
    .then((response) => dispatch(getContractAddedResponse(response)))
    .catch((error) => dispatch(getContractAddedResponse(error.response)));

export const getContractAddedResponse = (ContractAddedResponse) => {
  return { type: GET_SUCCESS_ADD_CONTRACT, payload: ContractAddedResponse };
  // return { type: GET_SUCCESS_ADD_CONTRACT, payload: { status: ContractAddedResponse.status, data: ContractAddedResponse.data } };
};

// Get single contract

const getContractRequest = () => ({
  type: GET_REQUEST_GET_CONTRACT,
});

export const GetContract = (id) => (dispatch) => {
  dispatch(getContractRequest());
  axios
    .get(`/contract/accessSingleContract/${id}`)
    .then((response) => dispatch(getContractResponse(response)));
};

export const getContractResponse = (ContractAddedResponse) => {
  return {
    type: GET_SUCCESS_GET_CONTRACT,
    payload: ContractAddedResponse.data,
  };
};

// Get contract
export const GetServiceLevel = () => (dispatch) =>
  axios
    .get(`/contract/allServiceLevelAgreement/`)
    .then((response) => dispatch(getServiceLeveResponse(response)));

export const getServiceLeveResponse = (ContractAddedResponse) => {
  return {
    type: GET_SUCCESS_GET_SERVICE_LEVEL,
    payload: ContractAddedResponse.data,
  };
};

// Update contract
export const UpdateContract = (id, data) => (dispatch) =>
  axios
    .put(`/contract/accessSingleContract/${id}`, data)
    .then((response) => dispatch(getUpdateContractResponse(response)))
    .catch((error) => dispatch(getUpdateContractResponse(error.response)));

export const getUpdateContractResponse = (ContractUpdatedResponse) => {
  // return { type: GET_SUCCESS_UPDATE_CONTRACT, payload: ContractUpdatedResponse.status };
  return {
    type: GET_SUCCESS_UPDATE_CONTRACT,
    payload: ContractUpdatedResponse,
  };
};

// Get contract
export const GetServices = () => (dispatch) =>
  axios
    .get(`/contract/allServices/`)
    .then((response) => dispatch(getServicesResponse(response)));

export const getServicesResponse = (ContractAddedResponse) => {
  return {
    type: GET_SUCCESS_GET_SERVICES,
    payload: ContractAddedResponse.data,
  };
};

// Invite user member
export const InviteContractMember = (data, index, ContractType) => (dispatch) =>
  axios
    .post(
      index === 0
        ? ContractType === "customer"
          ? "/contract/inviteContractCustomerAdmin/"
          : "/contract/inviteServiceProviderAdmin/"
        : "/contract/inviteContractUsers/",
      data
    )
    .then((response) => dispatch(getContractInvitedResponse(response.status)));

export const getContractInvitedResponse = (ContractInvitedResponse) => {
  return {
    type: GET_SUCCESS_INVITED_CONTRACT,
    payload: ContractInvitedResponse,
  };
};

export const InviteContractAdmin = (data, type) => (dispatch) =>
  axios
    .post(
      type === "customer"
        ? "/contract/inviteCustomer/"
        : "/contract/inviteServiceProvider/",
      data
    )
    .then((response) => dispatch(InviteContractAdminResponse(response.status)));

export const InviteContractAdminResponse = (ContractInvitedResponse) => {
  return {
    type: GET_SUCCESS_INVITED_CONTRACT_ADMIN,
    payload: ContractInvitedResponse,
  };
};

// Invite user member
export const AddContractGeneralSetting = (data) => (dispatch) =>
  axios
    .post("/contract/addGeneralSetting/", data)
    .then((response) =>
      dispatch(getAddedContractGeneralSettingResponse(response.status))
    );

export const getAddedContractGeneralSettingResponse = (
  ContractInvitedResponse
) => {
  return {
    type: GET_SUCCESS_CONTRACT_GENERAL_SETTING,
    payload: ContractInvitedResponse,
  };
};

// save address coverage
export const AddContractMapCoverage = (data) => (dispatch) =>
  axios
    .post("/contract/addMapCoverage/", data)
    .then((response) =>
      dispatch(getAddedContractCoverageResponse(response.status))
    );

export const getAddedContractCoverageResponse = (ContractInvitedResponse) => {
  return {
    type: GET_SUCCESS_CONTRACT_MAP_COVERAGE,
    payload: ContractInvitedResponse,
  };
};

export const AddNewContract = (show) => (dispatch) =>
  dispatch({ type: SHOW_ADD_NEW_CONTRACT, payload: show });

export const setContractActionType = (type) => (dispatch) =>
  dispatch({ type: CONTRACT_ACTION_TYPE, payload: type });

// Get single contract invite customer admin
export const GetInvitedCustomerAdmin = (id, type) => (dispatch) =>
  axios
    .get(`/contract/getInvitedCustomerAdminByContract/${id}/${type}/`)
    .then((response) =>
      dispatch(getInvitedCustomerAdminResponse(response.data))
    );

export const getInvitedCustomerAdminResponse = (
  ContractInvitedCustomerAdminResponse
) => {
  return {
    type: GET_INVITED_CUSTOMER_ADMIN_BY_CONTRACT,
    payload: ContractInvitedCustomerAdminResponse,
  };
};

// Get single contract invite customer user
export const GetInvitedCustomerUser = (id) => (dispatch) =>
  axios
    .get(`/contract/getInvitedCustomerUserByContract/${id}/`)
    .then((response) => dispatch(getInvitedCustomerUserResponse(response.data)))
    .catch(() => dispatch(getInvitedCustomerUserResponse([])));

export const getInvitedCustomerUserResponse = (
  ContractInvitedCustomerUserResponse
) => {
  return {
    type: GET_INVITED_CUSTOMER_USER_BY_CONTRACT,
    payload: ContractInvitedCustomerUserResponse,
  };
};

// Get single service provider / customer  contract 
export const GetInvitedServiceProvider = (id, type) => (dispatch) => {
  let endpoint = "";
  if (type === 'service_provider') {
    endpoint = "getInvitedServiceProviderByContract";
  }
  else {
    endpoint = "getInvitedCustomerByContract";
  }

  axios
    .get(`/contract/${endpoint}/${id}/`)
    .then((response) => dispatch(getInvitedServiceProviderResponse(response.data)))
    .catch(() => dispatch(getInvitedServiceProviderResponse([])));
}

export const getInvitedServiceProviderResponse = (
  ContractInvitedServiceProviderResponse
) => {
  return {
    type: GET_INVITED_SERVICE_PROVIDER_BY_CONTRACT,
    payload: ContractInvitedServiceProviderResponse,
  };
};

// Get single service provider / customer admin contract 
export const GetInvitedServiceProviderAdmin = (id, type) => (dispatch) => {
  let endpoint = "";
  if (type === 'service_provider') {
    endpoint = "getInvitedServiceProviderAdminByContract";
  }
  else {
    endpoint = "getInvitedCustomerAdminByContract";
  }

  axios
    .get(`/contract/${endpoint}/${id}/`)
    .then((response) => dispatch(getInvitedServiceProviderAdminResponse(response.data)))
    .catch(() => dispatch(getInvitedServiceProviderAdminResponse([])));
}

export const getInvitedServiceProviderAdminResponse = (
  ContractInvitedServiceProviderAdminResponse
) => {
  return {
    type: GET_INVITED_SERVICE_PROVIDER_ADMIN_BY_CONTRACT,
    payload: ContractInvitedServiceProviderAdminResponse,
  };
};

// update single service provider / customer  contract 
export const updateInvitedServiceProvider = (id, type, data) => (dispatch) => {
  let endpoint = "";
  if (type === 'service_provider') {
    endpoint = "getInvitedServiceProviderByContract";
  }
  else {
    endpoint = "getInvitedCustomerByContract";
  }

  axios
    .post(`/contract/${endpoint}/${id}/`, data)
    .then((response) => dispatch(getUpdatedInvitedServiceProviderResponse(response.status)))
    .catch(() => dispatch(getUpdatedInvitedServiceProviderResponse([])));
}

export const getUpdatedInvitedServiceProviderResponse = (
  ContractInvitedServiceProviderResponse
) => {
  return {
    type: SUCCESS_UPDATED_INVITED_SERVICE_PROVIDER_BY_CONTRACT,
    payload: ContractInvitedServiceProviderResponse,
  };
};

// update single service provider / customer admin contract 
export const updateInvitedServiceProviderAdmin = (id, type, data) => (dispatch) => {
  let endpoint = "";
  if (type === 'service_provider') {
    endpoint = "getInvitedServiceProviderAdminByContract";
  }
  else {
    endpoint = "getInvitedCustomerAdminByContract";
  }

  axios
    .post(`/contract/${endpoint}/${id}/`, data)
    .then((response) => dispatch(getUpdatedInvitedServiceProviderAdminResponse(response.data)))
    .catch(() => dispatch(getUpdatedInvitedServiceProviderAdminResponse([])));
}

export const getUpdatedInvitedServiceProviderAdminResponse = (
  ContractInvitedServiceProviderAdminResponse
) => {
  return {
    type: SUCCESS_UPDATED_INVITED_SERVICE_PROVIDER_ADMIN_BY_CONTRACT,
    payload: ContractInvitedServiceProviderAdminResponse,
  };
};

// Get single contract general settings
export const GetContractGeneralSetting = (id) => (dispatch) =>
  axios
    .get(`/contract/getGeneralSettingsByContract/${id}/`)
    .then((response) => dispatch(getGeneralSettingsResponse(response.data)));

export const getGeneralSettingsResponse = (ContractGeneralSettingResponse) => {
  return {
    type: GET_GENERAL_SETTINGS_BY_CONTRACT,
    payload: ContractGeneralSettingResponse,
  };
};

// update single contract general settings
export const UpdateContractGeneralSetting = (id, data) => (dispatch) =>
  axios
    .put(`/contract/accessSingleGeneralSetting/${id}/`, data)
    .then((response) =>
      dispatch(getUpdatedGeneralSettingsResponse(response.status))
    );

export const getUpdatedGeneralSettingsResponse = (
  ContractGeneralSettingResponse
) => {
  return {
    type: GET_SUCCESS_UPDATE_CONTRACT_GENERAL_SETTING,
    payload: ContractGeneralSettingResponse,
  };
};

// get contract address coverage
export const GetContractMapCoverage = (id) => (dispatch) =>
  axios
    .get(`/contract/getMapCoverageByContract/${id}/`)
    .then((response) => dispatch(getMapCoverageResponse(response.data)));

export const getMapCoverageResponse = (ContractMapCoverageResponse) => {
  return {
    type: GET_MAP_COVERAGE_BY_CONTRACT,
    payload: ContractMapCoverageResponse,
  };
};

// update single contract map coverage
export const UpdateContractMapCoverage = (id, data) => (dispatch) =>
  axios
    .put(`/contract/accessSingleMapCoverage/${id}/`, data)
    .then((response) =>
      dispatch(getUpdatedMapCoverageResponse(response.status))
    );

export const getUpdatedMapCoverageResponse = (ContractMapCoverageResponse) => {
  return {
    type: GET_SUCCESS_UPDATE_MAP_COVERAGE,
    payload: ContractMapCoverageResponse,
  };
};

// Get my contract
export const getMyContractDetails = () => (dispatch) =>
  axios
    .get(`contract/MyContract/`)
    .then((response) => dispatch(getMyContractDetailsResponse(response?.data)))
    .catch((e) => dispatch(getMyContractDetailsResponse(e.response.data)));

export const getMyContractDetailsResponse = (response) => {
  return { type: GET_MY_CONTRACT_DETAILS, payload: response };
};

export const ShowCurrentContract = (show) => (dispatch) =>
  dispatch({ type: SHOW_CURRENT_CONTRACT, payload: show });

// Get City Info
export const getCountryInfo = () => (dispatch) =>
  axios
    .get(`https://restcountries.com/v2/all`)
    .then((response) => dispatch(getCountryInfoResponse(response.data)));

export const getCountryInfoResponse = (countryData) => {
  return { type: GET_COUNTRY_DATA, payload: countryData };
};

// Delete Single Contract
const deleteSingleContractRequest = () => ({
  type: DELETE_SINGLE_CONTRACT_REQUEST,
});

export const deleteSingleContract = (id) => (dispatch) => {
  dispatch(deleteSingleContractRequest());
  axios
    .delete(`/contract/accessSingleContract/${id}`)
    .then((response) => dispatch(deleteSingleContractResponse(response)));
};

export const deleteSingleContractResponse = (response) => {
  return { type: DELETE_SINGLE_CONTRACT, payload: response };
};

export const handleShowLoader = (data) => {
  return { type: SHOW_LOADER, payload: data };
};

//Initial Values
export const setInitialVal = () => (dispatch) => {
  return Promise.all([
    dispatch({ type: GET_SUCCESS_ADD_CONTRACT, payload: {} }),
    dispatch({ type: GET_SUCCESS_INVITED_CONTRACT, payload: {} }),
    dispatch({ type: GET_SUCCESS_CONTRACT_GENERAL_SETTING, payload: {} }),
    dispatch({ type: GET_SUCCESS_CONTRACT_MAP_COVERAGE, payload: {} }),
    dispatch({ type: GET_SUCCESS_UPDATE_CONTRACT, payload: {} }),
    dispatch({
      type: GET_SUCCESS_UPDATE_CONTRACT_GENERAL_SETTING,
      payload: {},
    }),
    dispatch({ type: GET_SUCCESS_UPDATE_MAP_COVERAGE, payload: {} }),
  ]);
};
