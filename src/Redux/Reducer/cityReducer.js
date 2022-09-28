import { GET_ALL_CITIES } from "../Action/types.js";

const initialState = {
  allCity: {},
};

const cityReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_CITIES:
      return {
        ...state,
        allCity: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default cityReducer;
