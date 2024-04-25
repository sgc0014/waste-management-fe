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
  GET_ALL_CREATEDBY_OF_ZONETYPE_SUCCESS,
  GET_ALL_CREATEDBY_OF_ZONETYPE_ERROR,
  GET_ALL_CREATEDBY_OF_ZONETYPE_START,
  GET_ALL_CREATEDBY_OF_ZONEGROUP_START,
  GET_ALL_CREATEDBY_OF_ZONEGROUP_ERROR,
  GET_ALL_CREATEDBY_OF_ZONEGROUP_SUCCESS,
  GET_ALL_CREATEDBY_OF_ZONE_START,
  GET_ALL_CREATEDBY_OF_ZONE_ERROR,
  GET_ALL_CREATEDBY_OF_ZONE_SUCCESS,
  GET_ALL_ZONE_TYPE_BY_CUSTOMER,
  ALL_ZONES,
  ADD_ALL_ZONES,
  REMOVE_ALL_ZONES,
  UPDATE_ALL_ZONES,
  GET_LINKED_ZONE,
  GET_LINKED_ZONE_FAIL,
} from "../Action/types.js";

const initialState = {
  allZoneType: {},
  allZoneGroups: {},
  allZone: {},
  Zones: [],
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

  allZoneTypesByCustomerResponse: {},
  linkedZone:null
};

const zoneReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_ZONE_TYPE_DETAIL:
      return {
        ...state,
        allZoneType: action.payload,
        currentAction: action.type,
      };
    case GET_ALL_ZONE_TYPE_BY_CUSTOMER:
      return {
        ...state,
        getAllZoneTypeResponse: action.payload,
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

    case GET_ALL_CREATEDBY_OF_ZONETYPE_START:
      return {
        ...state,
        createdByZoneTypeLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_ZONETYPE_ERROR:
      return {
        ...state,
        createdByZoneTypeLoading: true,
        allCreatedByOfGroupTypeError: action.allCreatedByOfGroupTypeError,
      };

    case GET_ALL_CREATEDBY_OF_ZONETYPE_SUCCESS:
      return {
        ...state,
        createdByZoneTypeLoading: true,
        allCreatedByOfGroupTypeError: null,
        createdByOfZoneTypeList: action.createdByOfZoneTypeList,
      };

    case GET_ALL_CREATEDBY_OF_ZONE_START:
      return {
        ...state,
        createdByOfZoneLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_ZONE_ERROR:
      return {
        ...state,
        createdByOfZoneLoading: true,
        allCreatedByOfZoneError: action.allCreatedByOfZoneError,
      };

    case GET_ALL_CREATEDBY_OF_ZONE_SUCCESS:
      return {
        ...state,
        createdByOfZoneLoading: true,
        allCreatedByOfZoneError: null,
        createdByOfZoneList: action.createdByOfZoneList,
      };

    case GET_ALL_CREATEDBY_OF_ZONEGROUP_START:
      return {
        ...state,
        createdByZoneGroupLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_ZONEGROUP_ERROR:
      return {
        ...state,
        createdByZoneGroupLoading: true,
        allCreatedByOfZoneGroupError: action.allCreatedByOfZoneGroupError,
      };

    case GET_ALL_CREATEDBY_OF_ZONEGROUP_SUCCESS:
      return {
        ...state,
        createdByZoneGroupLoading: true,
        allCreatedByOfZoneGroupError: null,
        createdByOfZoneGroupList: action.createdByOfZoneGroupList,
      };

    case ALL_ZONES:
      return {
        ...state,
        Zones: action?.payload,
      };

    case ADD_ALL_ZONES:
      return {
        ...state,
        Zones: [
          ...state.Zones,
          ...[
            {
              id: action?.payload?.data?.id,
              name: action?.payload?.data?.name,
            },
          ],
        ],
      };

    case REMOVE_ALL_ZONES:
      let updatedZoneData = [];
      updatedZoneData = state.Zones?.filter((item) => {
        return item?.id !== action?.payload;
      });
      return {
        ...state,
        Zones: updatedZoneData,
      };

    case UPDATE_ALL_ZONES:
      const newZoneValue = action.payload;
      const newData = state.Zones?.map((item) => {
        if (item.id === newZoneValue.id)
          return { id: newZoneValue?.id, name: newZoneValue?.name };
        else {
          return item;
        }
      });
      return {
        ...state,
        Zones: newData,
      };

      case GET_LINKED_ZONE:
      return{
        ...state,
      linkedZone:action?.payload
    }

      case GET_LINKED_ZONE_FAIL:
      return{
        ...state,
        linkedZone:null
      }


    default:
      return state;
  }
};
export default zoneReducer;
