import moment from 'moment';
import {
  SET_FILTER,
  FETCH_BIN_DATA_COUNT,
  FETCH_MARKER,
  FILTER_START,
  FILTER_FAIL,
  FETCH_BIN_DATA_COUNT_START,
  FETCH_BIN_DATA_COUNT_FAIL,
  FILTER_REPORT_START,
  FILTER_REPORT_FAIL,
  FILTER_REPORT_SUCCESS,
  FETCH_DEFAULT_DATA_START,
  FETCH_DEFAULT_DATA_FAIL,
  FETCH_DEFAULT_DATA_SUCCESS,
  RESET_FILTER,
  SET_ALL_FILTER,
  SET_FILTER_CONTROL,
  FETCH_ZONE_POLYGON,
  FETCH_CITY_POLYGON,
  GET_USER_SESSION_DETAIL_START,
  GET_USER_SESSION_DETAIL_SUCCESS,
  GET_USER_SESSION_DETAIL_FAILURE
} from '../Action/types.js';

const initialState = {
  destinations: [],

  zones: [],

  vechiles: [],

  filterBy: [
    { name: 'City', value: 'city' },
    { name: 'Vehicle', value: 'plate' },
    { name: 'Zone', value: 'zone' },
  ],
  group_by: { name: 'Vehicle', value: 'plate' }
  ,



  liftData: [

  ],
  binData: [

  ],
  measureOptions: [
    {
      name: 'Position',
      value: 'Home_Waste_Bin_Position'
    },
    {
      name: 'Capacity',
      value: 'Home_Waste_Bin_Capacity'
    },
    {
      name: 'Color',
      value: 'Home_Waste_Bin_Color'
    },
    {
      name: 'Size',
      value: 'Home_Waste_Bin_Size'
    }
  ],

  positionData: [

  ],
  colorData: [

  ],
  capacityData: [],
  sizeData: [],

  selectedMeasures: [],

  selectedCity: [],
  selectedZone: [],
  selectedVechile: [],
  selectedRange: {
    name: 'Last Year'
  },
  selectedDate: {
    name: '2023',
    dateFrom: moment('2023-01-01').startOf('year').format('YYYY-MM-DD'),
    dateTo: moment('2023-01-01').endOf('year').format('YYYY-MM-DD')
  },
  selectedCapacityOptions: [],
  selectBinPositionOptions: [],
  selectBinColorOptions: [],
  selectBinSizeOptions: [],

  capacityOptions: [
    {
      name: 'capacity_0',
      value: '0%'
    },
    {
      name: 'capacity_50',
      value: '50%'
    },
    {
      name: 'capacity_100',
      value: '100%'
    }
  ],
  binColorOptions: [
    {
      name: 'green_count',
      value: 'GREEN'
    },
    {
      name: 'blue_count',
      value: 'BLUE'
    },
    {
      name: 'orange_count',
      value: 'ORANGE'
    },
    {
      name: 'unknown_count',
      value: 'UNKNOWN'
    }
  ],
  binSizeOptions: [
    {
      name: 'size_240_360',
      value: '240/360'
    },
    {
      name: 'size_770_1100',
      value: '770/1100'
    }
  ],

  binPositionOptions: [
    {
      name: 'position_open',
      value: 'OPEN'
    },
    {
      name: 'position_close',
      value: 'CLOSE'
    }
  ],

  averageData: {
    averageBin: [],
    averageLift: []
  },
  vechilePerformance: {
    vechileBin: [],
    vechileLift: [],
    vechileWorkingDays: [],
    vechileWorkingHours: [],

  },

  reportsData: {
    count: 0,
    data: [],
    page: 1,
    limit: 10
  },
  stateMarkers: [],
  loading: false,
  filterControl: {
    totalLifts: true,
    totalBins: true,
    binPosition: true,
    binSize: true,
    binColor: true,
    binCapacity: true,
    average: true,
    totalVechile: true,
    vechilePerformance: true
  },
  cityPolygon: null,
  zonePolygon: null,
  userFilterData: null
};

const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_USER_SESSION_DETAIL_START:
      return {
        ...state,
        loading: true
      }
    case GET_USER_SESSION_DETAIL_SUCCESS:
      return {
        ...state,
        userFilterData: action.payload,
        currentAction: action.type,
        loading: false
      };

    case GET_USER_SESSION_DETAIL_FAILURE:
      return {
        ...state,
        userFilterData: null,
        currentAction: action.type,
        loading: false

      };
    case SET_FILTER_CONTROL:
      return {
        ...state,
        filterControl: { ...state.filterControl, ...action.payload }
      };
    case SET_FILTER:
      console.log('action', action);
      return {
        ...state,
        [action?.payload?.name]: action?.payload?.value,
        loading: false
      };
    case SET_ALL_FILTER:
      return {
        ...state,
        ...action.payload
      }

    case FETCH_BIN_DATA_COUNT:
      return {
        ...state,
        ...action.payload,
        loading: false
      };
    case FETCH_DEFAULT_DATA_SUCCESS:
      return {
        ...state,
        ...action.payload,
        loading: false
      };
    case FILTER_REPORT_SUCCESS:
      return {
        ...state,
        reportsData: {
          ...state.reportsData,
          ...action.payload
        },
        loading: false
      };

    case RESET_FILTER:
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
          name: '2023',
          dateFrom: moment('2023-01-01').startOf('year').format('YYYY-MM-DD'),
          dateTo: moment('2023-01-01').endOf('year').format('YYYY-MM-DD')
        },
        selectedCapacityOptions: initialState.selectedCapacityOptions,
        selectBinPositionOptions: initialState.selectBinPositionOptions,
        selectBinColorOptions: initialState.selectBinColorOptions,
        selectBinSizeOptions: initialState.selectBinSizeOptions,

      }
    case FETCH_MARKER:
      console.log(action.payload);
      return {
        ...state,
        stateMarkers: [...action.payload],
        loading: false
      };

    case FETCH_DEFAULT_DATA_START:
    case FETCH_BIN_DATA_COUNT_START:
    case FILTER_START:
    case FILTER_REPORT_START:
      return {
        ...state,
        loading: true
      };
    case FETCH_DEFAULT_DATA_FAIL:
    case FETCH_BIN_DATA_COUNT_FAIL:
    case FILTER_FAIL:
    case FILTER_REPORT_FAIL:
      return {
        ...state,
        loading: false
      };

    case FETCH_ZONE_POLYGON:
      return {
        ...state,
        loading: false,
        zonePolygon: action.payload
      };
    case FETCH_CITY_POLYGON:
      return {
        ...state,
        loading: false,
        cityPolygon: action.payload
      };

    default:
      return state;
  }
};
export default filterReducer;
