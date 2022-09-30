import {
  GET_ALL_CUSTOMERS,
  GET_DELETE_CUSTOMER_RESPONSE,
  GET_DELETE_SELECTED_CUSTOMER_RESPONSE,
  GET_ALL_CUSTOMER_TYPES,
  GET_SUCCESS_ADDED_CUSTOMER,
  GET_SINGLE_CUSTOMER,
  GET_UPDATED_SELECTED_CUSTOMER_RESPONSE,
  LOGIN,
} from "../Action/types.js";

const initialState = {
  allCustomer: {},
  successDeleteCustomer: {},
  successDeleteSelectedCustomer: {},
  allCustomerType: {},
  successAddCustomer: {},
  SingleCustomer: {},
  successUpdatedCustomer: {},
  loginformSubmitted: {},
  AuthData: {},
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN:
      // console.log("login", action.payload.user);
      return {
        ...state,
        AuthData: action.payload,
        loginformSubmitted: false, // after update user formsubmition reset
      };
      break;
    case GET_ALL_CUSTOMERS:
      return {
        ...state,
        allCustomer: action.payload,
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
    default:
      return state;
  }
};
export default userReducer;
