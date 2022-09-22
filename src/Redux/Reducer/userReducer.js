import { GET_ALL_CUSTOMERS } from "../Action/types.js";

const initialState = {
  allCustomer: {},
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CUSTOMERS:
      return {
        ...state,
        allCustomer: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default userReducer;
