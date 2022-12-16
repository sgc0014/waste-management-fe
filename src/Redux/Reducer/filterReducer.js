import moment from 'moment';
import {
  GET_ALL_DRIVER,
  UPDATE_DRIVER,
  GET_SINGLE_DRIVER,
  DELETE_DRIVER,
  DELETE_SELECTED_DRIVER,
  ADD_DRIVER_REQUEST,
  ADD_DRIVER_ERROR,
  ADD_DRIVER_SUCCESS,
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
  FETCH_DEFAULT_DATA_SUCCESS
} from '../Action/types.js';

const initialState = {
  destinations: [],

  zones: ['unknown', 'Av ZONE'],

  vechiles: [],

  dates: [
    {
      name: 'Last Week'
    },
    {
      name: 'Last Month'
    },
    {
      name: 'Last Quater'
    },
    {
      name: 'Last Year'
    }
  ],

  month: [
    {
      name: 'January',
      year: '2022',
      dateFrom: moment('2022-01-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-01-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'February',
      year: '2022',
      dateFrom: moment('2022-02-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-02-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'March',
      year: '2022',
      dateFrom: moment('2022-03-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-03-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'April',
      year: '2022',
      dateFrom: moment('2022-04-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-04-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'May',
      year: '2022',
      dateFrom: moment('2022-05-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-05-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'June',
      year: '2022',
      dateFrom: moment('2022-06-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-06-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'July',
      year: '2022',
      dateFrom: moment('2022-07-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-07-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'August',
      year: '2022',
      dateFrom: moment('2022-08-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-08-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'September',
      year: '2022',
      dateFrom: moment('2022-09-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-09-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'October',
      year: '2022',
      dateFrom: moment('2022-10-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-10-01').endOf('month').format('YYYY-MM-DD')
    },
    {
      name: 'November',
      year: '2022',
      dateFrom: moment('2022-11-01').startOf('month').format('YYYY-MM-DD'),
      dateTo: moment('2022-11-01').endOf('month').format('YYYY-MM-DD')
    }
  ],
  week: [
    {
      name: 'Week 1',
      year: '2022',
      dateFrom: '2022-01-01',
      dateTo: moment('2022-01-09').endOf('isoWeek').format('YYYY-MM-DD')
    },
    {
      name: 'Week 2',
      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(1, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(1, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 3',

      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(2, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(2, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 4',

      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(3, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(3, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 5',

      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(4, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(4, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 6',
      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(5, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(5, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 7',
      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(6, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(6, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 8',
      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(7, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(7, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 9',
      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(8, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(8, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 10',
      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(9, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(9, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 11',
      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(10, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(10, 'weeks')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Week 12',
      year: '2022',
      dateFrom: moment('2022-01-09')
        .startOf('isoWeek')
        .add(11, 'weeks')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-09')
        .endOf('isoWeek')
        .add(11, 'weeks')
        .format('YYYY-MM-DD')
    }
  ],
  quater: [
    {
      name: 'Quater 1',
      year: '2022',
      dateFrom: moment('2022-01-01').startOf('quarters').format('YYYY-MM-DD'),
      dateTo: moment('2022-01-01').endOf('quarters').format('YYYY-MM-DD')
    },
    {
      name: 'Quater 2',

      year: '2022',
      dateFrom: moment('2022-01-01')
        .startOf('quarters')
        .add(1, 'quarters')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-01')
        .endOf('quarters')
        .add(1, 'quarters')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Quater 3',

      year: '2022',
      dateFrom: moment('2022-01-01')
        .startOf('quarters')
        .add(2, 'quarters')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-01')
        .endOf('quarters')
        .add(2, 'quarters')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Quater 4',

      year: '2022',
      dateFrom: moment('2022-01-01')
        .startOf('quarters')
        .add(3, 'quarters')
        .format('YYYY-MM-DD'),
      dateTo: moment('2022-01-01')
        .endOf('quarters')
        .add(3, 'quarters')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Quater 1',
      year: '2021',
      dateFrom: moment('2021-01-01').startOf('quarters').format('YYYY-MM-DD'),
      dateTo: moment('2021-01-01').endOf('quarters').format('YYYY-MM-DD')
    },
    {
      name: 'Quater 2',

      year: '2021',
      dateFrom: moment('2021-01-01')
        .startOf('quarters')
        .add(1, 'quarters')
        .format('YYYY-MM-DD'),
      dateTo: moment('2021-01-01')
        .endOf('quarters')
        .add(1, 'quarters')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Quater 3',

      year: '2021',
      dateFrom: moment('2021-01-01')
        .startOf('quarters')
        .add(2, 'quarters')
        .format('YYYY-MM-DD'),
      dateTo: moment('2021-01-01')
        .endOf('quarters')
        .add(2, 'quarters')
        .format('YYYY-MM-DD')
    },
    {
      name: 'Quater 4',

      year: '2021',
      dateFrom: moment('2021-01-01')
        .startOf('quarters')
        .add(3, 'quarters')
        .format('YYYY-MM-DD'),
      dateTo: moment('2021-01-01')
        .endOf('quarters')
        .add(3, 'quarters')
        .format('YYYY-MM-DD')
    }
  ],
  year: [
    {
      name: '2017',
      dateFrom: moment('2017-01-01').startOf('year').format('YYYY-MM-DD'),
      dateTo: moment('2017-01-01').endOf('year').format('YYYY-MM-DD')
    },
    {
      name: '2018',
      dateFrom: moment('2018-01-01').startOf('year').format('YYYY-MM-DD'),
      dateTo: moment('2018-01-01').endOf('year').format('YYYY-MM-DD')
    },
    {
      name: '2019',
      dateFrom: moment('2019-01-01').startOf('year').format('YYYY-MM-DD'),
      dateTo: moment('2019-01-01').endOf('year').format('YYYY-MM-DD')
    },
    {
      name: '2020',
      dateFrom: moment('2020-01-01').startOf('year').format('YYYY-MM-DD'),
      dateTo: moment('2020-01-01').endOf('year').format('YYYY-MM-DD')
    },
    {
      name: '2021',
      dateFrom: moment('2021-01-01').startOf('year').format('YYYY-MM-DD'),
      dateTo: moment('2021-01-01').endOf('year').format('YYYY-MM-DD')
    },
    {
      name: '2022',
      dateFrom: moment('2022-01-01').startOf('year').format('YYYY-MM-DD'),
      dateTo: moment('2022-01-01').endOf('year').format('YYYY-MM-DD')
    }
  ],
  selectedCity: [],
  selectedZone: [],
  selectedVechile: [],
  selectedRange: {
    name: 'Last Year'
  },
  selectedDate: {
    name: '2022',
    dateFrom: moment('2022-01-01').startOf('year').format('YYYY-MM-DD'),
    dateTo: moment('2022-01-01').endOf('year').format('YYYY-MM-DD')
  },

  liftData: [
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 },
    { label: '815-51-401 AI', value: 55 }
  ],
  binData: [
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 },
    { label: '815-51-401 AI', value: 3 }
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
  selectedMeasures: [],

  positionData: [
    {
      label: 'position_open_sum',
      value: 6
    },
    {
      label: 'position_close_sum',
      value: 24
    }
  ],
  colorData: [
    {
      label: 'color_green',
      value: 54
    },
    {
      label: 'color_blue',
      value: 4
    },
    {
      label: 'color_orange',
      value: 26
    },
    {
      label: 'color_unknown',
      value: 6
    }
  ],
  capacityData: [],
  sizeData: [],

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

  reportsData: {
    count: 0,
    data: [],
    page: 1,
    limit: 10
  },
  stateMarkers: [],
  loading: false
};

const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_FILTER:
      console.log('action', action);
      return {
        ...state,
        [action?.payload?.name]: action?.payload?.value,
        loading: false
      };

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

    default:
      return state;
  }
};
export default filterReducer;
