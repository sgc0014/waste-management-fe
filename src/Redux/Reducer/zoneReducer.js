import { GET_ALL_ZONE_TYPE_DETAIL } from "../Action/types.js";

const initialState = {
  allZoneType: {},
};

const zoneReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_ZONE_TYPE_DETAIL:
      return {
        ...state,
        allZoneType: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default zoneReducer;
