import {
  GET_ALL_CUSTOMERS,
  GET_DELETE_CUSTOMER_RESPONSE,
  GET_DELETE_SELECTED_CUSTOMER_RESPONSE,
  GET_ALL_CUSTOMER_TYPES,
  GET_SUCCESS_ADDED_CUSTOMER,
  GET_SINGLE_CUSTOMER,
  GET_UPDATED_SELECTED_CUSTOMER_RESPONSE,
  GET_ALL_CUSTOMER_USERS,
  GET_SUCCESS_ADD_CUSTOMER_TYPE,
  GET_DELETE_SELECTED_CUSTOMER_TYPE_RESPONSE,
  GET_DELETE_CUSTOMER_TYPE_RESPONSE,
  GET_SINGLE_CUSTOMER_TYPE,
  GET_UPDATED_SINGLE_CUSTOMER_TYPE,
  GET_POWERBI_DATA,
  GET_ALL_ROLES,
  GET_PERMITEED_ROLE_TO_ADD,
  GET_SUCCESS_ADD_CUSTOMER_USER,
  GET_SUCCESS_INVITED_CUSTOMER_USER,
  GET_SINGLE_ROLE,
  SUCCESS_SINGLE_ROLE_UPDATE,
  GET_SINGLE_USER,
  GET_SUCCESS_UPDATE_SINGLE_USER,
  GET_SUCCESS_DELETE_SINGLE_USER,
  GET_SUCCESS_DELETE_SELECTED_USER,
  POST_CHANGE_PASSWORD,
  GET_EVENT_LOGS,
  GET_COMPANY_DETAILS,
  SUCCESS_UPDATE_COMPANY_SETTING,
  POST_ADD_COMPANY_DETAILS,
  GET_SUCCESS_VERIFY_PASSWORD,
  GET_SUCCESS_FORGOT_PASSWORD,
  GET_ALL_CUSTOMER_ADMINS,
  GET_ALL_CUSTOMER_OWNERS,
  GET_ALL_SERVICE_PROVIDER_ADMINS,
  GET_ALL_SERVICE_PROVIDER_OWNERS,
  GET_ALL_CREATEDBY_OF_CUSTOMER_START,
  GET_ALL_CREATEDBY_OF_CUSTOMER_ERROR,
  GET_ALL_CREATEDBY_OF_CUSTOMER_SUCCESS,
  GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_START,
  GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_ERROR,
  GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_SUCCESS,
  GET_ALL_CUSTOMER_NAME_LIST_START,
  GET_ALL_CUSTOMER_NAME_LIST_ERROR,
  GET_ALL_CUSTOMER_NAME_LIST_SUCCESS,
  GET_ALL_CREATED_BY_USER_LIST_START,
  GET_ALL_CREATED_BY_USER_LIST_ERROR,
  GET_ALL_CREATED_BY_USER_LIST_SUCCESS,
  GET_CUSTOMER_BY_CONTRACT_SUCCESS,
  ALL_CUSTOMER
} from "../Action/types.js";

const initialState = {
  allCustomer: [],
  successDeleteCustomer: {},
  successDeleteSelectedCustomer: {},
  allCustomerType: {},
  successAddCustomer: {},
  SingleCustomer: {},
  successUpdatedCustomer: {},
  isLoggedIn: {},
  AuthData: {},
  LoginError: {},
  allCustomerUsers: {},
  successAddCustomerType: {},
  successDeleteSelectedCustomerType: {},
  successDeleteCustomerType: {},
  SingleCustomerType: {},
  successUpdatedCustomerType: {},
  PowerBIToken: {},
  allRoles: [],
  permittedRoles : [],
  successAddCustomerUser: {},
  successInviteCustomerUser: {},
  singleRole: {},
  successUpdateRole: {},
  singleUser: {},
  successUpdateUser: {},
  successDeleteUser: {},
  successDeleteSelectedUser: {},
  companyDetails: {},
  successCompanyDetails: {},
  successVerifyPassword: {},
  successForgotPassword: {},
  allServiceProviderAdmins: {},
  allServiceProviderOwners: {},
  allCustomerOwners: {},
  allCustomerAdmins: {},
  getAllCreatedByUser: [],
  AllCustomer: {}
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CUSTOMERS:
      return {
        ...state,
        allCustomer: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_CUSTOMER_NAME_LIST_START: {
      return {
        ...state,
        allCustomerNamesListLoading: true,
        currentAction: action.type,
      };
    }

    case GET_ALL_CUSTOMER_NAME_LIST_ERROR: {
      return {
        ...state,
        allCustomerNamesListLoading: false,
        allCustomerNamesListError: action.allCustomerNamesError,
        currentAction: action.type,
      };
    }

    case GET_ALL_CUSTOMER_NAME_LIST_SUCCESS: {
      return {
        ...state,
        allCustomerNamesListLoading: true,
        allCustomerNamesListError: null,
        allCustomerNamesList: action.allCustomerNamesList,
        currentAction: action.type,
      };
    }

    case ALL_CUSTOMER: {
      return {
        ...state,
        AllCustomer: action.payload,
      };
    }

    case GET_ALL_CUSTOMER_USERS:
      return {
        ...state,
        allCustomerUsers: action.payload,
        currentAction: action.type,
        total: action.payload.total,
      };

    case GET_ALL_SERVICE_PROVIDER_ADMINS:
      return {
        ...state,
        allServiceProviderAdmins: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_SERVICE_PROVIDER_OWNERS:
      return {
        ...state,
        allServiceProviderOwners: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_CUSTOMER_OWNERS:
      return {
        ...state,
        allCustomerOwners: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_CUSTOMER_ADMINS:
      return {
        ...state,
        allCustomerAdmins: action.payload,
        currentAction: action.type,
      };

    case GET_DELETE_CUSTOMER_RESPONSE:
      return {
        ...state,
        successDeleteCustomer: action.payload,
        currentAction: action.type,
      };

    case GET_DELETE_SELECTED_CUSTOMER_RESPONSE:
      return {
        ...state,
        successDeleteSelectedCustomer: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_CUSTOMER_TYPES:
      return {
        ...state,
        allCustomerType: action.payload,
        currentAction: action.type,
      };

    case GET_SUCCESS_ADDED_CUSTOMER:
      return {
        ...state,
        successAddCustomer: action.payload,
        currentAction: action.type,
      };

    case GET_SINGLE_CUSTOMER:
      return {
        ...state,
        SingleCustomer: action.payload,
        currentAction: action.type,
      };

    case GET_UPDATED_SELECTED_CUSTOMER_RESPONSE:
      return {
        ...state,
        successUpdatedCustomer: action.payload,
        currentAction: action.type,
      };

    case GET_SUCCESS_ADD_CUSTOMER_TYPE:
      return {
        ...state,
        successAddCustomerType: action.payload,
        currentAction: action.type,
      };

    case GET_DELETE_SELECTED_CUSTOMER_TYPE_RESPONSE:
      return {
        ...state,
        successDeleteSelectedCustomerType: action.payload,
        currentAction: action.type,
      };

    case GET_DELETE_CUSTOMER_TYPE_RESPONSE:
      return {
        ...state,
        successDeleteCustomerType: action.payload,
        currentAction: action.type,
      };

    case GET_SINGLE_CUSTOMER_TYPE:
      return {
        ...state,
        SingleCustomerType: action.payload,
        currentAction: action.type,
      };

    case GET_UPDATED_SINGLE_CUSTOMER_TYPE:
      return {
        ...state,
        successUpdatedCustomerType: action.payload,
        currentAction: action.type,
      };

    case GET_POWERBI_DATA:
      return {
        ...state,
        PowerBIToken: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_ROLES:
      return {
        ...state,
        allRoles: action.payload,
        currentAction: action.type,
      };
    case GET_PERMITEED_ROLE_TO_ADD:
      return {
        ...state,
        permittedRoles: action.payload,
        currentAction: action.type,
      };

    case GET_SUCCESS_ADD_CUSTOMER_USER:
      return {
        ...state,
        successAddCustomerUser: action.payload,
        currentAction: action.type,
      };

    case GET_SUCCESS_INVITED_CUSTOMER_USER:
      return {
        ...state,
        successInviteCustomerUser: action.payload,
        currentAction: action.type,
      };

    case GET_SINGLE_ROLE:
      return {
        ...state,
        singleRole: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_SINGLE_ROLE_UPDATE:
      return {
        ...state,
        successUpdateRole: action.payload,
        currentAction: action.type,
      };

    case GET_SINGLE_USER:
      return {
        ...state,
        singleUser: action.payload,
        currentAction: action.type,
      };

    case GET_SUCCESS_UPDATE_SINGLE_USER:
      return {
        ...state,
        successUpdateUser: action.payload,
        currentAction: action.type,
      };

    case GET_SUCCESS_DELETE_SINGLE_USER:
      return {
        ...state,
        successDeleteUser: action.payload,
        currentAction: action.type,
      };

    case GET_SUCCESS_DELETE_SELECTED_USER:
      return {
        ...state,
        successDeleteSelectedUser: action.payload,
        currentAction: action.type,
      };

    case POST_CHANGE_PASSWORD:
      return {
        ...state,
        changePasswordStatus: action.payload.status,
        changePasswordMessage: action.payload.message,
        currentAction: action.type,
      };

    case GET_EVENT_LOGS:
      return {
        ...state,
        eventLogs: action.payload,
        currentAction: action.type,
      };

    case GET_COMPANY_DETAILS:
      return {
        ...state,
        companyDetails: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_UPDATE_COMPANY_SETTING:
      return {
        ...state,
        successUpdateCompanyDetails: action.payload,
        currentAction: action.type,
      };

    case POST_ADD_COMPANY_DETAILS:
      return {
        ...state,
        addedCompanyDetails: action.payload,
        currentAction: action.type,
      };

    case GET_SUCCESS_VERIFY_PASSWORD:
      return {
        ...state,
        successVerifyPassword: action.payload,
        currentAction: action.type,
      };

    case GET_SUCCESS_FORGOT_PASSWORD:
      return {
        ...state,
        successForgotPassword: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_CUSTOMER_START:
      return {
        ...state,
        createdByCustomerLoading: true,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_CUSTOMER_ERROR:
      return {
        ...state,
        createdByCustomerLoading: false,
        allCreatedByOfCustomerError: action.allCreatedByOfCustomerError,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_CUSTOMER_SUCCESS:
      return {
        ...state,
        createdByCustomerLoading: false,
        allCreatedByOfCustomerError: null,
        createdByCustomerList: action.createdByCustomerList,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_START:
      return {
        ...state,
        createdByCustomerTypeLoading: true,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_ERROR:
      return {
        ...state,
        createdByCustomerTypeLoading: false,
        allCreatedByOfCustomerTypeError: action.allCreatedByOfCustomerTypeError,
        currentAction: action.type,
      };

    case GET_ALL_CREATEDBY_OF_CUSTOMER_TYPE_SUCCESS:
      return {
        ...state,
        createdByCustomerTypeLoading: false,
        allCreatedByOfCustomerTypeError: null,
        createdByCustomerTypeList: action.createdByCustomerTypeList,
        currentAction: action.type,
      };

    case GET_ALL_CREATED_BY_USER_LIST_START:
      return {
        ...state,
      };

    case GET_ALL_CREATED_BY_USER_LIST_ERROR:
      return {
        ...state,
      };

    case GET_ALL_CREATED_BY_USER_LIST_SUCCESS:
      return {
        ...state,
        getAllCreatedByUser: action.payload,
      };

    case GET_CUSTOMER_BY_CONTRACT_SUCCESS:
      return {
        ...state,
        allCustomerNamesList: action?.payload?.customers,
      };

    default:
      return state;
  }
};
export default userReducer;
