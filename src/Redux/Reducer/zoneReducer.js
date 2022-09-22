import {
  GET_ALL_ZONE_TYPE_DETAIL,
  GET_ALL_ZONE_DETAIL,
  GET_ALL_ZONE_GROUP_DETAIL,
  SUCCESS_ADD_ZONE,
  SUCCESS_DELETE_ZONE,
  GET_SINGLE_ZONE_DETAIL,
  UPDATE_SINGLE_ZONE_DETAIL,
  SUCCESS_DELETE_SELECTED_ZONE_TYPE,
  SUCCESS_DELETE_SELECTED_ZONE_GROUP,
} from '../Action/types.js';

const initialState = {
  allZoneType: {},
  allZoneGroups: {},
  allZone: {},
  SuccessAddZone: {},
  SuccessDeleteZone: {},
  singleZone: {},
  SuccessUpdateZone: {},
  SuccessDeleteSelectedZoneType: {},
  SuccessDeleteSelectedZoneGroup: {},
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
    case GET_ALL_ZONE_GROUP_DETAIL:
      return {
        ...state,
        allZoneGroups: action.payload,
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
    case GET_SINGLE_ZONE_DETAIL:
      return {
        ...state,
        singleZone: action.payload,
      };
      break;
    case UPDATE_SINGLE_ZONE_DETAIL:
      return {
        ...state,
        SuccessUpdateZone: action.payload,
      };
      break;
    case SUCCESS_DELETE_SELECTED_ZONE_TYPE:
      return {
        ...state,
        SuccessDeleteSelectedZoneType: action.payload,
      };
      break;
    case SUCCESS_DELETE_SELECTED_ZONE_GROUP:
      return {
        ...state,
        SuccessDeleteSelectedZoneGroup: action.payload,
      };
      break;

    default:
      return state;
  }
};
export default zoneReducer;
