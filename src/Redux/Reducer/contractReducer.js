import {
  GET_ALL_CONTRACTS,
  GET_SUCCESS_ADD_CONTRACT,
  GET_SUCCESS_INVITED_CONTRACT, SHOW_ADD_NEW_CONTRACT,
  GET_SUCCESS_CONTRACT_GENERAL_SETTING,
  GET_SUCCESS_GET_CONTRACT,
  GET_SUCCESS_GET_SERVICE_LEVEL,
  GET_SUCCESS_GET_SERVICES,
  GET_SUCCESS_CONTRACT_MAP_COVERAGE
} from "../Action/types.js";

const initialState = {
  allContracts: {},
  successAddedContract: {},
  successInvitedContract: {},
  showAddNewContract: false,
  successContractGeneralSetting: {},
  ServiceLevelAgreements: {},
  AllServices: {},
  successContractMapCoverage: {}
}  

const contractReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CONTRACTS:
      return {
        ...state,
        allContracts: action.payload,
        currentAction: action.type
      };

    case GET_SUCCESS_ADD_CONTRACT:
      return {
        ...state,
        successAddedContract: action.payload,
        currentAction: action.type
      };

    case GET_SUCCESS_GET_CONTRACT:
      return {
        ...state,
        currentlySelectedContract: action.payload,
        currentAction: action.type
      };


    case GET_SUCCESS_INVITED_CONTRACT:
      return {
        ...state,
        successInvitedContract: action.payload,
        currentAction: action.type
      };

    case SHOW_ADD_NEW_CONTRACT:
      return {
        ...state,
        showAddNewContract: action.payload,
        currentAction: action.type
      };

    case GET_SUCCESS_CONTRACT_GENERAL_SETTING:
      return {
        ...state,
        successContractGeneralSetting: action.payload,
        currentAction: action.type
      };
    case GET_SUCCESS_GET_SERVICE_LEVEL:
      return {
        ...state,
        ServiceLevelAgreements: action.payload,
        currentAction: action.type
      };
    case GET_SUCCESS_GET_SERVICES:
      return {
        ...state,
        AllServices: action.payload,
        currentAction: action.type
      };
    case GET_SUCCESS_CONTRACT_MAP_COVERAGE:
      return {
        ...state,
        successContractMapCoverage: action.payload,
        currentAction: action.type
      };  
    default:
      return state;
  }
};

export default contractReducer;  