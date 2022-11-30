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
  SUCCESS_ADD_ZONE_GROUP,
  GET_SINGLE_ZONE_GROUP_DETAIL,
  SUCCESS_UPDATE_ZONE_GROUP,
  SUCCESS_DELETE_SINGLE_ZONE_GROUP,
  UPDATE_SINGLE_ZONE_DETAIL_REQUEST,
  UPDATE_SINGLE_ZONE_DETAIL_ERROR,
  ZONE_DUMMY_ACTION,
} from "../Action/types.js";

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
  SuccessAddZoneGroup: {},
  SingleZoneGroup: {},
  SuccessUpdateZoneGroup: {},
  SuccessDeleteZoneGroup: {},
};

const zoneReducer = (state = initialState, action) => {
  switch (action.type) {
    case ZONE_DUMMY_ACTION:
      return {
        ...state,
        currentAction: action.type,
      };
    case GET_ALL_ZONE_TYPE_DETAIL:
      return {
        ...state,
        allZoneType: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_ZONE_DETAIL:
      return {
        ...state,
        allZone: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_ZONE_GROUP_DETAIL:
      return {
        ...state,
        allZoneGroups: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_ADD_ZONE:
      return {
        ...state,
        SuccessAddZone: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_DELETE_ZONE:
      return {
        ...state,
        SuccessDeleteZone: action.payload,
        currentAction: action.type,
      };

    case GET_SINGLE_ZONE_DETAIL:
      return {
        ...state,
        singleZone: action.payload,
        currentAction: action.type,
      };

    case UPDATE_SINGLE_ZONE_DETAIL_REQUEST:
      return {
        ...state,
        updatingSingleZone: true,
        currentAction: action.type,
      };

    case UPDATE_SINGLE_ZONE_DETAIL_ERROR:
      return {
        ...state,
        updatingSingleZone: false,
        updateSingleZoneError: action.updateSingleZoneError,
        currentAction: action.type,
      };

    case UPDATE_SINGLE_ZONE_DETAIL:
      return {
        ...state,
        updatingSingleZone: false,
        updateSingleZoneError: null,
        SuccessUpdateZone: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_DELETE_SELECTED_ZONE_TYPE:
      return {
        ...state,
        SuccessDeleteSelectedZoneType: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_DELETE_SELECTED_ZONE_GROUP:
      return {
        ...state,
        SuccessDeleteSelectedZoneGroup: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_ADD_ZONE_GROUP:
      return {
        ...state,
        SuccessAddZoneGroup: action.payload,
        currentAction: action.type,
      };

    case GET_SINGLE_ZONE_GROUP_DETAIL:
      return {
        ...state,
        SingleZoneGroup: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_UPDATE_ZONE_GROUP:
      return {
        ...state,
        SuccessUpdateZoneGroup: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_DELETE_SINGLE_ZONE_GROUP:
      return {
        ...state,
        SuccessDeleteZoneGroup: action.payload,
        currentAction: action.type,
      };

    default:
      return state;
  }
};
export default zoneReducer;
