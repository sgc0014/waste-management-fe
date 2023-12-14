import {
  GET_ALL_SITE_TYPE_DETAIL,
  GET_ALL_SITE_DETAIL,
  SUCCESS_ADD_SITE,
  SUCCESS_DELETE_SITE,
  GET_SINGLE_SITE_DETAIL,
  UPDATE_SINGLE_SITE_DETAIL,
  SUCCESS_DELETE_SELECTED_SITE_TYPE,
  UPDATE_SINGLE_SITE_DETAIL_REQUEST,
  UPDATE_SINGLE_SITE_DETAIL_ERROR,
  GET_ALL_CREATEDBY_OF_SITETYPE_SUCCESS,
  GET_ALL_CREATEDBY_OF_SITETYPE_ERROR,
  GET_ALL_CREATEDBY_OF_SITETYPE_START,
  GET_ALL_CREATEDBY_OF_SITE_START,
  GET_ALL_CREATEDBY_OF_SITE_ERROR,
  GET_ALL_CREATEDBY_OF_SITE_SUCCESS,
  GET_ALL_SITE_TYPE_BY_CUSTOMER,
  ALL_SITES,
  ADD_ALL_SITES,
  REMOVE_ALL_SITES,
  UPDATE_ALL_SITES,
  FETCH_SITE_DEFAULT_START,
  FETCH_SITE_DEFAULT_FAIL,
  FETCH_SITE_DEFAULT_SUCCESS,
  GET_SITE_DETAILS,
} from "../Action/types.js";

const initialState = {
  allSiteType: {},
  allSiteGroups: {},
  allSite: {},
  Sites: [],
  SuccessAddSite: {},
  SuccessDeleteSite: {},
  singleSite: {},
  SuccessUpdateSites: {},
  SuccessDeleteSelectedSiteType: {},
  SuccessDeleteSelectedZoneGroup: {},
  SuccessAddSiteGroup: {},
  singleSiteGroup: {},
  SuccessUpdateSitesGroup: {},
  SuccessDeleteSiteGroup: {},
  loading: false,
  siteIdOptions: [],
  allSiteTypesByCustomerResponse: {},
  selectedSiteDetails: {}
};

const zoneReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_SITE_DEFAULT_START:
      return {
        ...state,
        loading: true
      }
    case FETCH_SITE_DEFAULT_FAIL:
      return {
        ...state,
        loading: false
      }
    case FETCH_SITE_DEFAULT_SUCCESS:
      return {
        ...state,
        loading: false,
        ...action.payload
      }
    case GET_ALL_SITE_TYPE_DETAIL:
      return {
        ...state,
        allSiteType: action.payload,
        currentAction: action.type,
      };
    case GET_ALL_SITE_TYPE_BY_CUSTOMER:
      return {
        ...state,
        getAllSiteTypeResponse: action.payload,
        currentAction: action.type,
      };

    case GET_ALL_SITE_DETAIL:
      return {
        ...state,
        allSite: action.payload,
        currentAction: action.type,
      };

    case GET_SITE_DETAILS:
      return {
        ...state,
        selectedSiteDetails: action.payload,
      };

    case SUCCESS_ADD_SITE:
      return {
        ...state,
        SuccessAddSite: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_DELETE_SITE:
      return {
        ...state,
        SuccessDeleteSite: action.payload,
        currentAction: action.type,
      };

    case GET_SINGLE_SITE_DETAIL:
      return {
        ...state,
        singleSite: action.payload,
        currentAction: action.type,
      };

    case UPDATE_SINGLE_SITE_DETAIL_REQUEST:
      return {
        ...state,
        updatingSingleSite: true,
        currentAction: action.type,
      };

    case UPDATE_SINGLE_SITE_DETAIL_ERROR:
      return {
        ...state,
        updatingSingleSite: false,
        updateSingleSiteError: action.updateSingleSiteError,
        currentAction: action.type,
      };

    case UPDATE_SINGLE_SITE_DETAIL:
      return {
        ...state,
        updatingSingleSite: false,
        updateSingleSiteError: null,
        SuccessUpdateSites: action.payload,
        currentAction: action.type,
      };

    case SUCCESS_DELETE_SELECTED_SITE_TYPE:
      return {
        ...state,
        SuccessDeleteSelectedSiteType: action.payload,
        currentAction: action.type,
      };


    case GET_ALL_CREATEDBY_OF_SITETYPE_START:
      return {
        ...state,
        createdBySiteTypeLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_SITETYPE_ERROR:
      return {
        ...state,
        createdBySiteTypeLoading: true,
        allCreatedByOfGroupTypeError: action.allCreatedByOfGroupTypeError,
      };

    case GET_ALL_CREATEDBY_OF_SITETYPE_SUCCESS:
      return {
        ...state,
        createdBySiteTypeLoading: true,
        allCreatedByOfGroupTypeError: null,
        createdByOfSiteTypeList: action.createdByOfSiteTypeList,
      };

    case GET_ALL_CREATEDBY_OF_SITE_START:
      return {
        ...state,
        createdByOfSiteLoading: true,
      };

    case GET_ALL_CREATEDBY_OF_SITE_ERROR:
      return {
        ...state,
        createdByOfSiteLoading: true,
        allCreatedByOfSiteError: action.allCreatedByOfSiteError,
      };

    case GET_ALL_CREATEDBY_OF_SITE_SUCCESS:
      return {
        ...state,
        createdByOfSiteLoading: true,
        allCreatedByOfSiteError: null,
        createdByOfSiteList: action.createdByOfSiteList,
      };


    case ALL_SITES:
      return {
        ...state,
        Sites: action?.payload,
      };

    case ADD_ALL_SITES:
      return {
        ...state,
        Sites: [
          ...state.Sites,
          ...[
            {
              id: action?.payload?.data?.id,
              name: action?.payload?.data?.name,
            },
          ],
        ],
      };

    case REMOVE_ALL_SITES:
      let updatedZoneData = [];
      updatedZoneData = state.Sites?.filter((item) => {
        return item?.id !== action?.payload;
      });
      return {
        ...state,
        Sites: updatedZoneData,
      };

    case UPDATE_ALL_SITES:
      const newZoneValue = action.payload;
      const newData = state.Sites?.map((item) => {
        if (item.id === newZoneValue.id)
          return { id: newZoneValue?.id, name: newZoneValue?.name };
        else {
          return item;
        }
      });
      return {
        ...state,
        Sites: newData,
      };

    default:
      return state;
  }
};
export default zoneReducer;
