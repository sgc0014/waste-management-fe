import {
  GET_ALL_REGION_TYPE_DETAIL,
  GET_ALL_REGION_DETAIL,
  SUCCESS_ADD_REGION,
  SUCCESS_DELETE_REGION,
  GET_SINGLE_REGION_DETAIL,
  UPDATE_SINGLE_REGION_DETAIL,
  SUCCESS_DELETE_SELECTED_REGION_TYPE,
  UPDATE_SINGLE_REGION_DETAIL_REQUEST,
  UPDATE_SINGLE_REGION_DETAIL_ERROR,
  GET_ALL_CREATEDBY_OF_REGIONTYPE_SUCCESS,
  GET_ALL_CREATEDBY_OF_REGIONTYPE_ERROR,
  GET_ALL_CREATEDBY_OF_REGIONTYPE_START,
  GET_ALL_CREATEDBY_OF_REGION_START,
  GET_ALL_CREATEDBY_OF_REGION_ERROR,
  GET_ALL_CREATEDBY_OF_REGION_SUCCESS,
  GET_ALL_REGION_TYPE_BY_CUSTOMER,
  ALL_REGION,
  ADD_ALL_REGION,
  REMOVE_ALL_REGION,
  UPDATE_ALL_REGION,
  GET_REGION_DETAILS,
} from "../Action/types.js";

const initialState = {
  allRegionType: {},
  allRegionGroups: {},
  allRegion: {},
  Region: [],
  SuccessAddRegion: {},
  SuccessDeleteRegion: {},
  singleRegion: {},
  SuccessUpdateRegion: {},
  SuccessDeleteSelectedRegionType: {},
  SuccessDeleteSelectedZoneGroup: {},
  SuccessAddRegionGroup: {},
  singleRegionGroup: {},
  SuccessUpdateRegionGroup: {},
  SuccessDeleteRegionGroup: {},

  allRegionTypesByCustomerResponse: {},
  selectedRegionDetails:{}
};

const zoneReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_REGION_TYPE_DETAIL:
      return {
        ...state,
        allRegionType: action.payload,
        currentAction: action.type,
      };
    case GET_ALL_REGION_TYPE_BY_CUSTOMER:
      return {
        ...state,
        getAllRegionTypeResponse: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_REGION_DETAIL:
      return {
        ...state,
        allRegion: action.payload,
        currentAction: action.type,
      };



    case SUCCESS_ADD_REGION:
      return {
        ...state,
        SuccessAddRegion: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_DELETE_REGION:
      return {
        ...state,
        SuccessDeleteRegion: action.payload,
        currentAction: action.type,
      };
      case GET_REGION_DETAILS:
        return {
          ...state,
          selectedRegionDetails: action.payload,
        };

    case GET_SINGLE_REGION_DETAIL:
      return {
        ...state,
        singleRegion: action.payload,
        currentAction: action.type,
      };

    case UPDATE_SINGLE_REGION_DETAIL_REQUEST:
      return {
        ...state,
        updatingSingleRegion: true,
        currentAction: action.type,
      };

    case UPDATE_SINGLE_REGION_DETAIL_ERROR:
      return {
        ...state,
        updatingSingleRegion: false,
        updateSingleRegionError: action.updateSingleRegionError,
        currentAction: action.type,
      };

    case UPDATE_SINGLE_REGION_DETAIL:
      return {
        ...state,
        updatingSingleRegion: false,
        updateSingleRegionError: null,
        SuccessUpdateRegion: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_DELETE_SELECTED_REGION_TYPE:
      return {
        ...state,
        SuccessDeleteSelectedRegionType: action.payload,
        currentAction: action.type,
      };


    case GET_ALL_CREATEDBY_OF_REGIONTYPE_START:
      return {
        ...state,
        createdByRegionTypeLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_REGIONTYPE_ERROR:
      return {
        ...state,
        createdByRegionTypeLoading: true,
        allCreatedByOfGroupTypeError: action.allCreatedByOfGroupTypeError,
      };

    case GET_ALL_CREATEDBY_OF_REGIONTYPE_SUCCESS:
      return {
        ...state,
        createdByRegionTypeLoading: true,
        allCreatedByOfGroupTypeError: null,
        createdByOfRegionTypeList: action.createdByOfRegionTypeList,
      };

    case GET_ALL_CREATEDBY_OF_REGION_START:
      return {
        ...state,
        createdByOfRegionLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_REGION_ERROR:
      return {
        ...state,
        createdByOfRegionLoading: true,
        allCreatedByOfRegionError: action.allCreatedByOfRegionError,
      };

    case GET_ALL_CREATEDBY_OF_REGION_SUCCESS:
      return {
        ...state,
        createdByOfRegionLoading: true,
        allCreatedByOfRegionError: null,
        createdByOfRegionList: action.createdByOfRegionList,
      };


    case ALL_REGION:
      return {
        ...state,
        Region: action?.payload,
      };

    case ADD_ALL_REGION:
      return {
        ...state,
        Region: [
          ...state.Region,
          ...[
            {
              id: action?.payload?.data?.id,
              name: action?.payload?.data?.name,
            },
          ],
        ],
      };

    case REMOVE_ALL_REGION:
      let updatedZoneData = [];
      updatedZoneData = state.Region?.filter((item) => {
        return item?.id !== action?.payload;
      });
      return {
        ...state,
        Region: updatedZoneData,
      };

    case UPDATE_ALL_REGION:
      const newZoneValue = action.payload;
      const newData = state.Region?.map((item) => {
        if (item.id === newZoneValue.id)
          return { id: newZoneValue?.id, name: newZoneValue?.name };
        else {
          return item;
        }
      });
      return {
        ...state,
        Region: newData,
      };

    default:
      return state;
  }
};
export default zoneReducer;
