import { GET_ALL_VEHICLES } from "../Action/types.js";

const initialState = {
  allVehicle: {},
};

const fleetReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_VEHICLES:
      return {
        ...state,
        allVehicle: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default fleetReducer;
