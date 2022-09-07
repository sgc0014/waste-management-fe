import {
  GET_ALL_ZONE_TYPE_DETAIL,
  GET_ALL_ZONE_DETAIL,
} from "../Action/types.js";

const initialState = {
  allZoneType: {},
  allZone: {},
};

const zoneReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_ZONE_TYPE_DETAIL:
      return {
        ...state,
        allZoneType: action.payload,
      };
      break;
    case GET_ALL_ZONE_DETAIL:
      return {
        ...state,
        allZone: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default zoneReducer;
