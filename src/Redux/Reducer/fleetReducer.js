import { GET_ALL_VEHICLES, GET_ALL_VEHICLE_TYPES } from "../Action/types.js";

const initialState = {
  allVehicle: {},
  allVehicleType: {},
};

const fleetReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_VEHICLES:
      return {
        ...state,
        allVehicle: action.payload,
      };
      break;
    case GET_ALL_VEHICLE_TYPES:
      return {
        ...state,
        allVehicleType: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default fleetReducer;
