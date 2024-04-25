import {
  GET_ALL_LOCATION_DETAIL,
  GET_ALL_LOCATION_GROUP_DETAIL,
  SUCCESS_ADD_LOCATION_GROUP,
  GET_ALL_LOCATION_TYPE_DETAIL,
  SUCCESS_ADD_LOCATION_TYPE,
  SUCCESS_ADD_LOCATION_TO_GROUP,
  DELETE_LOCATION_BY_ID,
  DELETE_LOCATION_TYPE,
  DELETE_LOCATION_GROUP,
  GET_SINGLE_LOCATION_GROUP_DETAIL,
  UPDATE_SINGLE_LOCATION_GROUP,
  DELETE_SELECTED_LOCATION,
  DELETE_SELECTED_LOCATION_TYPE,
  DELETE_SELECTED_LOCATION_GROUP,
  SUCCESS_ADD_LOCATION_DETAIL,
  GET_ALL_CREATEDBY_OF_LOCATION_START,
  GET_ALL_CREATEDBY_OF_LOCATION_ERROR,
  GET_ALL_CREATEDBY_OF_LOCATION_SUCCESS,
  GET_ALL_CREATEDBY_OF_LOCATION_TYPE_START,
  GET_ALL_CREATEDBY_OF_LOCATION_TYPE_ERROR,
  GET_ALL_CREATEDBY_OF_LOCATION_TYPE_SUCCESS,
  GET_ALL_CREATEDBY_OF_LOCATION_GROUP_SUCCESS,
  GET_ALL_CREATEDBY_OF_LOCATION_GROUP_ERROR,
  GET_ALL_CREATEDBY_OF_LOCATION_GROUP_START,
  EDIT_LOCATION_REQUEST,
  EDIT_LOCATION_SUCCESS,
  EDIT_LOCATION_FAILED,
  EDIT_LOCATION_TYPE_REQUEST,
  EDIT_LOCATION_TYPE_SUCCESS,
  EDIT_LOCATION_TYPE_FAILED,
  GET_ALL_LOCATION_BY_CUSTOMER_REQUEST,
  GET_ALL_LOCATION_BY_CUSTOMER_SUCCESS,
  GET_ALL_LOCATION_BY_CUSTOMER_FAILURE,
  ALL_LOCATIONS,
  ADD_ALL_LOCATIONS,
  REMOVE_ALL_LOCATIONS,
  UPDATE_ALL_LOCATIONS,
  GET_SINGLE_LOCATION_DETAIL,
  GET_LINKED_LOCATION,
} from "../Action/types.js";

const initialState = {
  allLocation: {},
  Locations: [],
  allLocationByCustomer: [],
  loading: false,
  allLocationGroup: [],
  allLocationType: {},
  successAddLocationGroup: {},
  successAddLocationType: {},
  successAddLocationToGroup: {},
  deleteLocationById: {},
  suceessDeleteLocationType: {},
  successDeleteLocationGroup: {},
  singleLocationGroup: {},
  successUpdatedSingleLocationGroup: {},
  successSelectedDeleteLocation: {},
  successSelectedDeleteLocationType: {},
  successSelectedDeleteLocationGroup: {},
  successAddLocation: {},
  successUpdateLocation: false,
  successUpdateLocationType: false,
  singlelocationDetail:null,
  linkedLocation:null
};

const locationReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_LINKED_LOCATION:
    return{
      ...state,
      linkedLocation: action.payload,
    }
    case GET_SINGLE_LOCATION_DETAIL:
      return {
        ...state,
        singlelocationDetail: action.payload,
      };
    case GET_ALL_LOCATION_DETAIL:
      return {
        ...state,
        allLocation: action.payload,
      };

    case GET_ALL_LOCATION_GROUP_DETAIL:
      return {
        ...state,
        allLocationGroup: action.payload,
      };

    case GET_ALL_LOCATION_TYPE_DETAIL:
      return {
        ...state,
        allLocationType: action.payload,
      };

    case GET_ALL_LOCATION_BY_CUSTOMER_REQUEST:
      return {
        ...state,
        loading: true,
      };

    case GET_ALL_LOCATION_BY_CUSTOMER_SUCCESS:
      return {
        ...state,
        allLocationByCustomer: action.payload,
        loading: false,
      };

    case GET_ALL_LOCATION_BY_CUSTOMER_FAILURE:
      return {
        ...state,
        loading: false,
      };

    case SUCCESS_ADD_LOCATION_GROUP:
      return {
        ...state,
        successAddLocationGroup: action.payload,
      };

    case SUCCESS_ADD_LOCATION_TYPE:
      return {
        ...state,
        successAddLocationType: action.payload,
      };

    case SUCCESS_ADD_LOCATION_TO_GROUP:
      return {
        ...state,
        successAddLocationToGroup: action.payload,
      };

    case DELETE_LOCATION_BY_ID:
      return {
        ...state,
        deleteLocationById: action.payload,
      };

    case DELETE_LOCATION_TYPE:
      return {
        ...state,
        suceessDeleteLocationType: action.payload,
      };

    case DELETE_LOCATION_GROUP:
      return {
        ...state,
        successDeleteLocationGroup: action.payload,
      };

    case GET_SINGLE_LOCATION_GROUP_DETAIL:
      return {
        ...state,
        singleLocationGroup: action.payload,
      };

    case UPDATE_SINGLE_LOCATION_GROUP:
      return {
        ...state,
        successUpdatedSingleLocationGroup: action.payload,
      };

    case DELETE_SELECTED_LOCATION:
      return {
        ...state,
        successSelectedDeleteLocation: action.payload,
      };

    case DELETE_SELECTED_LOCATION_TYPE:
      return {
        ...state,
        successSelectedDeleteLocationType: action.payload,
      };

    case DELETE_SELECTED_LOCATION_GROUP:
      return {
        ...state,
        successSelectedDeleteLocationGroup: action.payload,
      };

    case SUCCESS_ADD_LOCATION_DETAIL:
      return {
        ...state,
        successAddLocation: action.payload,
      };

    case GET_ALL_CREATEDBY_OF_LOCATION_START:
      return {
        ...state,
        createdByLocationLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_LOCATION_ERROR:
      return {
        ...state,
        createdByLocationLoading: false,
        allCreatedByOfLocationError: action.allCreatedByOfLocationError,
      };

    case GET_ALL_CREATEDBY_OF_LOCATION_SUCCESS:
      return {
        ...state,
        createdByLocationLoading: false,
        allCreatedByOfLocationError: null,
        createdByLocationList: action.createdByLocationList,
      };

    case GET_ALL_CREATEDBY_OF_LOCATION_TYPE_START:
      return {
        ...state,
        createdByLocationTypeLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_LOCATION_TYPE_ERROR:
      return {
        ...state,
        createdByLocationTypeLoading: false,
        allCreatedByOfLocationTypeError: action.allCreatedByOfLocationTypeError,
      };

    case GET_ALL_CREATEDBY_OF_LOCATION_TYPE_SUCCESS:
      return {
        ...state,
        createdByLocationTypeLoading: false,
        allCreatedByOfLocationTypeError: null,
        createdByLocationTypeList: action.createdByLocationTypeList,
      };

    case GET_ALL_CREATEDBY_OF_LOCATION_GROUP_START:
      return {
        ...state,
        createdByLocationGroupLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_LOCATION_GROUP_ERROR:
      return {
        ...state,
        createdByLocationGroupLoading: false,
        allCreatedByOfLocationGroupError:
          action.allCreatedByOfLocationGroupError,
      };

    case GET_ALL_CREATEDBY_OF_LOCATION_GROUP_SUCCESS:
      return {
        ...state,
        createdByLocationGroupLoading: false,
        allCreatedByOfLocationGroupError: null,
        createdByLocationGroupList: action.createdByLocationGroupList,
      };
    case EDIT_LOCATION_REQUEST:
      return {
        ...state,
        successUpdateLocation: false,
      };
    case EDIT_LOCATION_SUCCESS:
      return {
        ...state,
        successUpdateLocation: true,
      };
    case EDIT_LOCATION_FAILED:
      return {
        ...state,
        successUpdateLocation: false,
      };
    case EDIT_LOCATION_TYPE_REQUEST:
      return {
        ...state,
        successUpdateLocationType: false,
      };
    case EDIT_LOCATION_TYPE_SUCCESS:
      return {
        ...state,
        successUpdateLocationType: true,
      };
    case EDIT_LOCATION_TYPE_FAILED:
      return {
        ...state,
        successUpdateLocationType: false,
      };
    case ALL_LOCATIONS:
      return {
        ...state,
        Locations: action.payload?.results,
      };
    case ADD_ALL_LOCATIONS:
      return {
        ...state,
        Locations: [
          ...state.Locations,
          ...[
            {
              id: action?.payload?.data?.id,
              name: action?.payload?.data?.name,
            },
          ],
        ],
      };

    case REMOVE_ALL_LOCATIONS:
      let updatedLocationData = [];
      updatedLocationData = state.Locations?.filter((item) => {
        return item?.id !== action?.payload;
      });
      return {
        ...state,
        Locations: updatedLocationData,
      };

    case UPDATE_ALL_LOCATIONS:
      const newLocationValue = action.payload;
      const newData = state.Locations?.map((item) => {
        if (item.id === newLocationValue.id)
          return { id: newLocationValue?.id, name: newLocationValue?.name };
        else {
          return item;
        }
      });
      return {
        ...state,
        Locations: newData,
      };
    default:
      return state;
  }
};
export default locationReducer;
