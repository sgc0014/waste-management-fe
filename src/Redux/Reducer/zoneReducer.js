import {
  GET_ALL_ZONE_TYPE_DETAIL,
  GET_ALL_ZONE_DETAIL,
  SUCCESS_ADD_ZONE,
  SUCCESS_DELETE_ZONE,
} from "../Action/types.js";

const initialState = {
  allZoneType: {},
  allZone: {},
  SuccessAddZone: {},
  SuccessDeleteZone: {},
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
    case SUCCESS_ADD_ZONE:
      return {
        ...state,
        SuccessAddZone: action.payload,
      };
      break;
    case SUCCESS_DELETE_ZONE:
      return {
        ...state,
        SuccessDeleteZone: action.payload,
      };
      break;
    default:
      return state;
  }
};
export default zoneReducer;
