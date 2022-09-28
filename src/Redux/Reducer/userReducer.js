import {
  GET_ALL_CUSTOMERS,
  GET_DELETE_CUSTOMER_RESPONSE,
  GET_DELETE_SELECTED_CUSTOMER_RESPONSE,
  GET_ALL_CUSTOMER_TYPES,
  GET_SUCCESS_ADDED_CUSTOMER,
} from "../Action/types.js";

const initialState = {
  allCustomer: {},
  successDeleteCustomer: {},
  successDeleteSelectedCustomer: {},
  allCustomerType: {},
  successAddCustomer: {},
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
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
    default:
      return state;
  }
};
export default userReducer;
