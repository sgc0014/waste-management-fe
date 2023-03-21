import moment from 'moment';
import {
  FAVORITE_DASHBOARD_DELETE_FAIL,
  FAVORITE_DASHBOARD_DELETE_START,
  FAVORITE_DASHBOARD_DELETE_SUCCESS,
  FAVORITE_DASHBOARD_FAIL,
  FAVORITE_DASHBOARD_START,
  FAVORITE_DASHBOARD_SUCCESS,
  FETCH_AVERAGE_FILTER_DATA,
  FETCH_AVERAGE_FILTER_DATA_START,
  FETCH_BIN_DATA_COUNT,
  FETCH_BIN_DATA_COUNT_FAIL,
  FETCH_BIN_DATA_COUNT_START,
  FETCH_CITY_POLYGON,
  FETCH_DEFAULT_DATA_FAIL,
  FETCH_DEFAULT_DATA_START,
  FETCH_DEFAULT_DATA_SUCCESS,
  FETCH_FAVORITE_DASHBOARD_FAIL,
  FETCH_FAVORITE_DASHBOARD_START,
  FETCH_FAVORITE_DASHBOARD_SUCCESS,
  FETCH_MARKER,
  FETCH_MARKER_CLUSTER,
  FETCH_MARKER_FAIL,
  FETCH_MARKER_START,
  FETCH_MORE_WASTE_BIN,
  FETCH_VSS_DATA_START,
  FETCH_VSS_DATA_SUCCESS,
  FETCH_WORKPLAN_DEFAULT_DATA_START,
  FETCH_WORKPLAN_DEFAULT_DATA_SUCCESS,
  FETCH_ZONE_POLYGON,
  FILTER_FAIL,
  FILTER_REPORT_FAIL,
  FILTER_REPORT_START,
  FILTER_REPORT_SUCCESS,
  FILTER_START,
  REMOVE_FILTER_DATA,
  REMOVE_WORKPLAN_FILTER_DATA,
  RESET_FILTER,
  RESET_WORKPLAN_FILTER,
  SELECT_FAVORITE,
  SELECT_FAVORITE_START,
  SET_ALL_FILTER,
  SET_FILTER,
  SET_FILTER_CONTROL,
  SET_FILTER_TAB_VALUE,
  SET_WORKPLAN_ALL_FILTER,
  SET_WORKPLAN_FILTER
} from '../Action/types.js';
import { uniq } from 'lodash';

const initialState = {
  destinations: [],

  zones: [],
  containers: [],
  vechiles: [],
  cityPolygon: null,
  zonePolygon: null,
  userFilterData: null,
  containersData: null,
  locationsData: []
  ,
  locations: [],
  cityData: [],
  zonesData: [],
  vss_plates: [],


  liftData: [

  ],
  binData: [

  ],
  selectedContainers: [],
  selectedCity: [],
  selectedZone: [],
  selectedVechile: [],
  selectedLocation: [],
  selectedMapCity: [],
  selectedMapZone: [],
  selectedMapVechile: [],
  selectedMapLocation: [],
  selectedRange: {
    name: 'Last Year'
  },
  selectedDate: {
    name: 'Exact Dates',
    dateFrom: moment('2023-01-01').startOf('year').format('YYYY-MM-DD'),
    dateTo: moment('2023-01-01').endOf('year').format('YYYY-MM-DD')
  },
  defaultDateFrom: moment().subtract(1, 'year').startOf('year').format('YYYY-MM-DD'),
  defaultDateTo: moment().subtract(1, 'year').endOf('year').format('YYYY-MM-DD'),
  isFlexible: false,
  isDynamicDate: true,
  selectedCapacityOptions: [],
  selectBinPositionOptions: [],
  selectBinColorOptions: [],
  selectBinSizeOptions: [],
  selectLiftStatusOptions: [],
  
  loading: false,
  filterTabValue: 0,
  favoriteLoading: false,
  mapLoading: false,
  binAverageFilter: null,
  liftAverageFilter: null,
  positionAverageFilter: null,
  sizeAverageFilter: null,
  colorAverageFilter: null,
  capacityAverageFilter: null,
  binCurrPerDay: null,
  liftCurrPerDay: null,
  positionCurrPerDay: null,
  sizeCurrPerDay: null,
  colorCurrPerDay: null,
  capacityCurrPerDay: null,
  start_date: null,
  start_time: {
    hours: '12',
    minutes: '00'
  },
  repeat: "daily",
  period: 3,
  day_week_month: "sunday",
  containersQuote:0

};

const workplanReducer = (state = initialState, action) => {
  switch (action.type) {


    case SET_WORKPLAN_FILTER:
      return {
        ...state,
        [action?.payload?.name]: action?.payload?.value,
        loading: false,

      };
    case SET_WORKPLAN_ALL_FILTER:
      return {
        ...state,
        ...action.payload,
      }



    case RESET_WORKPLAN_FILTER:
      return {
        ...state,
        selectedMeasures: initialState.selectedMeasures,
        selectedCity: initialState.selectedCity,
        selectedZone: initialState.selectedZone,
        selectedVechile: initialState.selectedVechile,
        selectedRange: {
          name: 'Last Year'
        },
        selectedDate: {
          name: 'Exact Dates',
          dateFrom: moment('2023-01-01').startOf('year').format('YYYY-MM-DD'),
          dateTo: moment('2023-01-01').endOf('year').format('YYYY-MM-DD')
        },
        selectedCapacityOptions: initialState.selectedCapacityOptions,
        selectBinPositionOptions: initialState.selectBinPositionOptions,
        selectBinColorOptions: initialState.selectBinColorOptions,
        selectBinSizeOptions: initialState.selectBinSizeOptions,
        filterControl: initialState.filterControl,
        favorite: null,
        filterTabValue: 0,
        selectLiftStatusOptions: initialState.selectLiftStatusOptions,
        defaultDateFrom: initialState.defaultDateFrom,
        defaultDateTo: initialState.defaultDateTo,
        isFlexible: false
      }
    case REMOVE_WORKPLAN_FILTER_DATA:
      return {
        ...initialState

      }


    case FETCH_WORKPLAN_DEFAULT_DATA_START:
      return {
        ...state,
        loading: true
      };

    case FETCH_WORKPLAN_DEFAULT_DATA_SUCCESS:
      return {
        ...state,
        ...action.payload,
        loading: false
      };
    case FETCH_DEFAULT_DATA_FAIL:
      return {
        ...state,
        loading: false,
        reportsData: initialState.reportsData
      };


    case FAVORITE_DASHBOARD_DELETE_START:
    case FETCH_FAVORITE_DASHBOARD_START:
    case FAVORITE_DASHBOARD_START:

      return {
        ...state,
        favoriteLoading: true
      }

    case FAVORITE_DASHBOARD_SUCCESS:
      let finalFavoriteList = state.favoriteList
      if (action.payload?.edit) {
        finalFavoriteList = finalFavoriteList.map(elem => {
          if (elem?._id === action?.payload?.data?._id) {
            return action?.payload?.data
          }
          return elem
        })
      } else {
        finalFavoriteList = [...state.favoriteList, ...action.payload];
      }
      return {
        ...state,
        favoriteLoading: false,
        favoriteList: finalFavoriteList,
        favorite: !action.payload?.edit ? action.payload[0] : action.payload.data,
        filterTabValue: !action.payload?.edit ? finalFavoriteList.length : state.filterTabValue


      };
    case FAVORITE_DASHBOARD_DELETE_FAIL:
    case FETCH_FAVORITE_DASHBOARD_FAIL:
    case FAVORITE_DASHBOARD_FAIL:
      return {
        ...state,
        favoriteLoading: false,
        error: action.payload
      };

    case FETCH_FAVORITE_DASHBOARD_SUCCESS:
      return {
        ...state,
        favoriteList: action.payload,
        favoriteLoading: false
      };



    case FAVORITE_DASHBOARD_DELETE_SUCCESS:
      return {
        ...state,
        favoriteLoading: false,
        favoriteList: state.favoriteList.filter((elem) => elem?._id !== action.payload),
        favorite: action.payload === state.favorite?._id ? null : state?.favorite,
        filterTabValue: 0

      };
    case SELECT_FAVORITE_START:
      return {
        ...state,
        favoriteLoading: true,
      }
    case SELECT_FAVORITE:
      return {
        ...state,
        favorite: state.favoriteList.find((elem) => elem?._id === action.payload),
        favoriteLoading: false,

      }
    case SET_FILTER_TAB_VALUE:
      return {
        ...state,
        filterTabValue: action.payload
      }

    default:
      return state;
  }
};
export default workplanReducer;
