import {
  GET_ALL_CUSTOMERS,
  GET_DELETE_CUSTOMER_RESPONSE,
  GET_DELETE_SELECTED_CUSTOMER_RESPONSE,
  GET_ALL_CUSTOMER_TYPES,
  GET_SUCCESS_ADDED_CUSTOMER,
  GET_SINGLE_CUSTOMER,
  GET_UPDATED_SELECTED_CUSTOMER_RESPONSE,
  LOGIN,
  LOGOUT,
  LOGIN_FAIL,
  GET_ALL_CUSTOMER_USERS,
  GET_SUCCESS_ADD_CUSTOMER_TYPE,
  GET_DELETE_SELECTED_CUSTOMER_TYPE_RESPONSE,
  GET_DELETE_CUSTOMER_TYPE_RESPONSE,
  GET_SINGLE_CUSTOMER_TYPE,
  GET_UPDATED_SINGLE_CUSTOMER_TYPE,
  GET_POWERBI_DATA,
  GET_ALL_ROLES,
  GET_SUCCESS_ADD_CUSTOMER_USER,
  GET_SUCCESS_INVITED_CUSTOMER_USER,
  GET_SINGLE_ROLE,
  SUCCESS_SINGLE_ROLE_UPDATE,
  GET_SINGLE_USER,
  GET_SUCCESS_UPDATE_SINGLE_USER,
  GET_SUCCESS_DELETE_SINGLE_USER,
  GET_SUCCESS_DELETE_SELECTED_USER,
  GET_PROFILE_DETAILS,
  POST_UPDATE_PROFILE_DETAILS,
  POST_CHANGE_PASSWORD,
  GET_EVENT_LOGS
} from "../Action/types.js";

const initialState = {
  allCustomer: {},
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
  allRoles: {},
  successAddCustomerUser: {},
  successInviteCustomerUser: {},
  singleRole: {},
  successUpdateRole: {},
  singleUser: {},
  successUpdateUser: {},
  successDeleteUser: {},
  successDeleteSelectedUser: {}
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        AuthData: action.payload,
        isLoggedIn: true, // after update user formsubmition reset
      };
      break;
    case LOGIN_FAIL:
      return {
        ...state,
        LoginError: action.payload,
        isLoggedIn: false, // after update user formsubmition reset
      };
      break;
    case GET_ALL_CUSTOMERS:
      return {
        ...state,
        allCustomer: action.payload,
      };
      break;
    case GET_ALL_CUSTOMER_USERS:
      return {
        ...state,
        allCustomerUsers: action.payload,
      };
      break;
    case GET_DELETE_CUSTOMER_RESPONSE:
      return {
        ...state,
        successDeleteCustomer: action.payload,
      };
      break;
    case GET_DELETE_SELECTED_CUSTOMER_RESPONSE:
      return {
        ...state,
        successDeleteSelectedCustomer: action.payload,
      };
      break;
    case GET_ALL_CUSTOMER_TYPES:
      return {
        ...state,
        allCustomerType: action.payload,
      };
      break;
    case GET_SUCCESS_ADDED_CUSTOMER:
      return {
        ...state,
        successAddCustomer: action.payload,
      };
      break;
    case GET_SINGLE_CUSTOMER:
      return {
        ...state,
        SingleCustomer: action.payload,
      };
      break;
    case GET_UPDATED_SELECTED_CUSTOMER_RESPONSE:
      return {
        ...state,
        successUpdatedCustomer: action.payload,
      };
      break;
    case LOGOUT:
      return {
        ...state,
        isLoggedIn: false,
        AuthData: {},
      };
    case GET_SUCCESS_ADD_CUSTOMER_TYPE:
      return {
        ...state,
        successAddCustomerType: action.payload,
      };
      break;
    case GET_DELETE_SELECTED_CUSTOMER_TYPE_RESPONSE:
      return {
        ...state,
        successDeleteSelectedCustomerType: action.payload,
      };
      break;
    case GET_DELETE_CUSTOMER_TYPE_RESPONSE:
      return {
        ...state,
        successDeleteCustomerType: action.payload,
      };
      break;
    case GET_SINGLE_CUSTOMER_TYPE:
      return {
        ...state,
        SingleCustomerType: action.payload,
      };
      break;
    case GET_UPDATED_SINGLE_CUSTOMER_TYPE:
      return {
        ...state,
        successUpdatedCustomerType: action.payload,
      };
      break;
    case GET_POWERBI_DATA:
      return {
        ...state,
        PowerBIToken: action.payload,
      };
      break;
    case GET_ALL_ROLES:
      return {
        ...state,
        allRoles: action.payload,
      };
      break;
    case GET_SUCCESS_ADD_CUSTOMER_USER:
      return {
        ...state,
        successAddCustomerUser: action.payload,
      };
      break;
    case GET_SUCCESS_INVITED_CUSTOMER_USER:
      return {
        ...state,
        successInviteCustomerUser: action.payload,
      };
      break;
    case GET_SINGLE_ROLE:
      return {
        ...state,
        singleRole: action.payload,
      };
      break;
    case SUCCESS_SINGLE_ROLE_UPDATE:
      return {
        ...state,
        successUpdateRole: action.payload,
      };
      break;
    case GET_SINGLE_USER:
      return {
        ...state,
        singleUser: action.payload,
      };
      break;
    case GET_SUCCESS_UPDATE_SINGLE_USER:
      return {
        ...state,
        successUpdateUser: action.payload,
      };
      break;
    case GET_SUCCESS_DELETE_SINGLE_USER:
      return {
        ...state,
        successDeleteUser: action.payload,
      };
      break;
    case GET_SUCCESS_DELETE_SELECTED_USER:
      return {
        ...state,
        successDeleteSelectedUser: action.payload,
      };
      break;

    case GET_PROFILE_DETAILS:
      return {
        ...state,
        userProfile: action.payload
      }

    case POST_UPDATE_PROFILE_DETAILS:
      return {
        ...state,
        userProfile: action.payload.profile,
        successUpdateUser: action.payload.status
      }

    case POST_CHANGE_PASSWORD:
      return {
        ...state,
        changePasswordStatus: action.payload.status,
        changePasswordMessage: action.payload.message
      }

    case GET_EVENT_LOGS:
      return {
        ...state,
        eventLogs: action.payload
      }

    default:
      return state;
  }
};
export default userReducer;
