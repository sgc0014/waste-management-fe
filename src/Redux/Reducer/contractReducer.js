import {
  GET_ALL_CONTRACTS,
  GET_SUCCESS_ADD_CONTRACT,
  GET_SUCCESS_INVITED_CONTRACT
} from "../Action/types.js";

const initialState = {
  allContracts: {},
  successAddedContract: {},
  successInvitedContract: {}
};

const contractReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CONTRACTS:
      return {
        ...state,
        allContracts: action.payload,
      };
      break;
    case GET_SUCCESS_ADD_CONTRACT:
      return {
        ...state,
        successAddedContract: action.payload,
      };
      break;
    case GET_SUCCESS_INVITED_CONTRACT:
      return {
        ...state,
        successInvitedContract: action.payload,
      };
      break;  
    default:
      return state;
  }
};

export default contractReducer;  