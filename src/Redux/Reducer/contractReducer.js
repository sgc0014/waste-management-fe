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
  GET_SUCCESS_UPDATE_CONTRACT_GENERAL_SETTING,
  SHOW_CURRENT_CONTRACT,
  GET_SUCCESS_UPDATE_MAP_COVERAGE,
  GET_MY_CONTRACT_DETAILS,
  GET_COUNTRY_DATA,
  GET_STATE_DATA,
  GET_CITY_DATA,
  DELETE_SINGLE_CONTRACT,
  GET_REQUEST_GET_CONTRACT,
  DELETE_SINGLE_CONTRACT_REQUEST,
  SHOW_LOADER,
  GET_SUCCESS_INVITED_CONTRACT_ADMIN,
  GET_INVITED_SERVICE_PROVIDER_BY_CONTRACT,
  GET_INVITED_SERVICE_PROVIDER_ADMIN_BY_CONTRACT,
  SUCCESS_INVITE_SERVICE_PROVIDER_ADMIN_BY_CONTRACT,
  SUCCESS_INVITE_SERVICE_PROVIDER_BY_CONTRACT,
  GET_SUCCESS_VALIDATE_EMAIL,
  GET_SUCCESS_RESET_PASSWORD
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
  allInvitedCustomerUser: [],
  GeneralSettingByContract: {},
  MapCoverageByContract: {},
  successUpdateContract: {},
  successUpdateContractGeneralSetting: {},
  successUpdateMapCoverage: {},
  MyContracts: {},
  showLoader: false,
  singleInvitedServicreProvider: [],
  successInviteServiceProviderAdmin: {},
  successInviteServiceProvider: {},
  singleInvitedServiceProviderAdmin: [],
  successValidateEmail: {},
  successResetPassword: {}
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
        loadingSingleCotnract: false,
        successAddedContract: action.payload,
        currentAction: action.type
      };
    case GET_REQUEST_GET_CONTRACT:
      return {
        ...state,
        loadingSingleCotnract: true,
        currentAction: action.type
      }
    case GET_SUCCESS_GET_CONTRACT:
      return {
        ...state,
        loadingSingleCotnract: false,
        currentlySelectedContract: action.payload,
        currentAction: action.type
      };
    case GET_SUCCESS_INVITED_CONTRACT:
      return {
        ...state,
        successInvitedContract: action.payload,
        currentAction: action.type
      };
    case GET_SUCCESS_INVITED_CONTRACT_ADMIN:
      return {
        ...state,
        successInvitedContractAdmin: action.payload,
        currentAction: action.type
      };
    case SHOW_ADD_NEW_CONTRACT:
      return {
        ...state,
        showAddNewContract: action.payload,
        currentAction: action.type
      };
    case SHOW_CURRENT_CONTRACT:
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
    case CONTRACT_ACTION_TYPE:
      return {
        ...state,
        contractActionType: action.payload,
        currentAction: action.type
      };
    case GET_INVITED_CUSTOMER_ADMIN_BY_CONTRACT:
      return {
        ...state,
        allInvitedCustomerAdmin: action.payload,
        currentAction: action.type
      };
    case GET_INVITED_CUSTOMER_USER_BY_CONTRACT:
      return {
        ...state,
        allInvitedCustomerUser: action.payload,
        currentAction: action.type
      };
    case GET_INVITED_SERVICE_PROVIDER_BY_CONTRACT:
      return {
        ...state,
        singleInvitedServicreProvider: action.payload,
        currentAction: action.type
      };
    case GET_INVITED_SERVICE_PROVIDER_ADMIN_BY_CONTRACT:
      return {
        ...state,
        singleInvitedServiceProviderAdmin: action.payload,
        currentAction: action.type
      };
    case GET_GENERAL_SETTINGS_BY_CONTRACT:
      return {
        ...state,
        GeneralSettingByContract: action.payload,
        currentAction: action.type
      };
    case GET_MAP_COVERAGE_BY_CONTRACT:
      return {
        ...state,
        MapCoverageByContract: action.payload,
        currentAction: action.type
      };
    case GET_SUCCESS_UPDATE_CONTRACT:
      return {
        ...state,
        loadingSingleCotnract: false,
        successUpdateContract: action.payload,
        currentAction: action.type
      };
    case GET_SUCCESS_UPDATE_CONTRACT_GENERAL_SETTING:
      return {
        ...state,
        successUpdateContractGeneralSetting: action.payload,
        currentAction: action.type
      };
    case SUCCESS_INVITE_SERVICE_PROVIDER_ADMIN_BY_CONTRACT:
      return {
        ...state,
        successInviteServiceProviderAdmin: action.payload,
        currentAction: action.type
      };
    case SUCCESS_INVITE_SERVICE_PROVIDER_BY_CONTRACT:
      return {
        ...state,
        successInviteServiceProvider: action.payload,
        currentAction: action.type
      };
    case GET_SUCCESS_UPDATE_MAP_COVERAGE:
      return {
        ...state,
        successUpdateMapCoverage: action.payload,
        currentAction: action.type
      };
    case GET_MY_CONTRACT_DETAILS:
      return {
        ...state,
        MyContracts: action.payload,
        currentAction: action.type
      };

    case GET_COUNTRY_DATA:
      return {
        ...state,
        countryData: action.payload,
        currentAction: action.type
      };

    case GET_STATE_DATA:
      return {
        ...state,
        stateData: action.payload,
        currentAction: action.type
      };

    case GET_CITY_DATA:
      return {
        ...state,
        cityData: action.payload,
        currentAction: action.type
      };

    case DELETE_SINGLE_CONTRACT_REQUEST:
      return {
        ...state,
        loadingDeleteSingleCotnract: true,
        currentAction: action.type
      }
    case DELETE_SINGLE_CONTRACT:
      return {
        ...state,
        deletedContractDetails: action.payload,
        loadingDeleteSingleCotnract: false,
        currentAction: action.type
      }
    case GET_SUCCESS_VALIDATE_EMAIL:
      return {
        ...state,
        successValidateEmail: action.payload,
        currentAction: action.type
      }
    case GET_SUCCESS_RESET_PASSWORD:
      return {
        ...state,
        successResetPassword: action.payload,
        currentAction: action.type
      }
    case SHOW_LOADER:
      return {
        ...state,
        showLoader: action.payload,
      }
    default:
      return state;
  }
};

export default contractReducer;  