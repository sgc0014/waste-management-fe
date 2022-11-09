import {
  GET_ALL_CONTRACTS,
  GET_SUCCESS_ADD_CONTRACT,
  GET_SUCCESS_INVITED_CONTRACT, SHOW_ADD_NEW_CONTRACT,
  GET_SUCCESS_CONTRACT_GENERAL_SETTING,
  GET_SUCCESS_GET_CONTRACT,
  GET_SUCCESS_GET_SERVICE_LEVEL,
  GET_SUCCESS_GET_SERVICES,
  GET_SUCCESS_CONTRACT_MAP_COVERAGE,
  CONTRACT_ACTION_TYPE,
  GET_INVITED_CUSTOMER_ADMIN_BY_CONTRACT,
  GET_INVITED_CUSTOMER_USER_BY_CONTRACT,
  GET_GENERAL_SETTINGS_BY_CONTRACT,
  GET_MAP_COVERAGE_BY_CONTRACT,
  GET_SUCCESS_UPDATE_CONTRACT,
  GET_SUCCESS_UPDATE_CONTRACT_GENERAL_SETTING
} from "../Action/types.js";

const initialState = {
  allContracts: {},
  successAddedContract: {},
  successInvitedContract: {},
  showAddNewContract: false,
  successContractGeneralSetting: {},
  ServiceLevelAgreements: {},
  AllServices: {},
  successContractMapCoverage: {},
  contractActionType: "",
  allInvitedCustomerAdmin: {},
  allInvitedCustomerUser: {},
  GeneralSettingByContract: {},
  MapCoverageByContract: {},
  successUpdateContract: {},
  successUpdateContractGeneralSetting: {},
}

const contractReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CONTRACTS:
      return {
        ...state,
        allContracts: action.payload,
      };
    case GET_SUCCESS_ADD_CONTRACT:
      return {
        ...state,
        successAddedContract: action.payload,
      };
    case GET_SUCCESS_GET_CONTRACT:
      return {
        ...state,
        currentlySelectedContract: action.payload,
      };
    case GET_SUCCESS_INVITED_CONTRACT:
      return {
        ...state,
        successInvitedContract: action.payload,
      };
    case SHOW_ADD_NEW_CONTRACT:
      return {
        ...state,
        showAddNewContract: action.payload,
      };
    case GET_SUCCESS_CONTRACT_GENERAL_SETTING:
      return {
        ...state,
        successContractGeneralSetting: action.payload,
      };
    case GET_SUCCESS_GET_SERVICE_LEVEL:
      return {
        ...state,
        ServiceLevelAgreements: action.payload,
      };
    case GET_SUCCESS_GET_SERVICES:
      return {
        ...state,
        AllServices: action.payload,
      };
    case GET_SUCCESS_CONTRACT_MAP_COVERAGE:
      return {
        ...state,
        successContractMapCoverage: action.payload,
      };
    case CONTRACT_ACTION_TYPE:
      return {
        ...state,
        contractActionType: action.payload,
      };
    case GET_INVITED_CUSTOMER_ADMIN_BY_CONTRACT:
      return {
        ...state,
        allInvitedCustomerAdmin: action.payload,
      };
    case GET_INVITED_CUSTOMER_USER_BY_CONTRACT:
      return {
        ...state,
        allInvitedCustomerUser: action.payload,
      };
    case GET_GENERAL_SETTINGS_BY_CONTRACT:
      return {
        ...state,
        GeneralSettingByContract: action.payload,
      };
    case GET_MAP_COVERAGE_BY_CONTRACT:
      return {
        ...state,
        MapCoverageByContract: action.payload,
      };
    case GET_SUCCESS_UPDATE_CONTRACT:
      return {
        ...state,
        successUpdateContract: action.payload,
      };
    case GET_SUCCESS_UPDATE_CONTRACT_GENERAL_SETTING:
      return {
        ...state,
        successUpdateContractGeneralSetting: action.payload,
      };
    default:
      return state;
  }
};

export default contractReducer;  