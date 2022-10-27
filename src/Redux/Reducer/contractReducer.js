import {
  GET_ALL_CONTRACTS,
} from "../Action/types.js";
  
const initialState = {
  allContracts: {},
};

const contractReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CONTRACTS:
      return {
        ...state,
        allContracts: action.payload,
      };
      break;
    default:
      return state;
  }
};
  
export default contractReducer;  