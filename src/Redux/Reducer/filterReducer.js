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
} from "../Action/types.js";

const initialState = {
  destinations: ["Ramat Gan", "Givatayim", "Bat Yam", "Tel Aviv-Yafo", "Herzliya", "unknown", "Emek Hefer Regional Council", "Holon", "Modiin-Maccabim-Reut", "Kfar Sava", "Raanana", "יהודה", "Haifa District"],
  zones: ["unknown", "Av ZONE"],
  vechiles: ["154-50-402 dachas", "635-07-701", "695-69-102", "34-115-89", "780-19-002 dahas", "310-41-601", "137-97-802", "635-07-801", "11-191-39", "421-91-102", "815-51-401 AI", "154-73-002", "154-73-202", "310-41-501", "70-723-33", "70-207-33", "369-29-501", "659-65-901", "345-03-301 dachas", "70-724-33"],
  dates: [{
    name: 'Last Week',

  },
  {
    name: 'Last Month',
  },
  {
    name: 'Last Quater'
  },
  {
    name: 'Last Year'
  }
  ]

  , month: [
    {
      name: 'January',
      year: '2022',

    },
    {
      name: 'February',
      year: '2022'

    },
    {
      name: 'March',
      year: '2022'
      ,

    },
    {
      name: 'April',
      year: '2022'

    },
    {
      name: 'May',
      year: '2022'

    },
    {
      name: 'June',
      year: '2022'

    },
    {
      name: 'July',
      year: '2022'

    },
    {
      name: 'August',
      year: '2022'

    },
    {
      name: 'September',
      year: '2022'

    },
    {
      name: 'October',
      year: '2022'

    },
    {
      name: 'November',
      year: '2022'

    },

  ]
  , week: [{
    name: 'Week 1',
    year: '2022'
  },
  {
    name: 'Week 2',
    year: '2022'

  },
  {
    name: 'Week 3'

    , year: '2022'
  },
  {
    name: 'Week 4'

    , year: '2022'
  },
  {
    name: 'Week 5'

    , year: '2022'
  },
  {
    name: 'Week 6'
    , year: '2022'

  },
  {
    name: 'Week 6'
    , year: '2022'
  },
  {
    name: 'Week 7'
    , year: '2022'
  },
  {
    name: 'Week 8'
    , year: '2022'
  },
  {
    name: 'Week 9'
    , year: '2022'
  },
  {
    name: 'Week 10'
    , year: '2022'
  },
  {
    name: 'Week 11'
    , year: '2022'
  }
  ]
  , quater: [
    {
      name: 'Quater 1',
      year: '2022'

    },
    {
      name: 'Quater 2'

      , year: '2022'
    },
    {
      name: 'Quater 3'

      , year: '2022'
    },
    {
      name: 'Quater 4'

      , year: '2022'
    },
    {
      name: 'Quater 1',
      year: '2021'

    },
    {
      name: 'Quater 2'

      , year: '2021'
    },
    {
      name: 'Quater 3'

      , year: '2021'
    },
    {
      name: 'Quater 4'

      , year: '2021'
    },

  ]
  , year: [
    {

      name: '2017'
    },
    {

      name: '2018'
    },
    {


      name: '2019'
    },
    {


      name: '2020'
    },
    {


      name: '2021'
    },
    {

      name: '2022'
    },

  ],
  selectedCity: [],
  selectedZone: [],
  selectedVechile: [],
  selectedRange: {
    name: 'Last Week',

  },
  selectedDate: {
    name: 'Week 1',
    year: '2022'
  },
  liftData: [{ "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }, { "label": "815-51-401 AI", "value": 55 }],
  binData: [{ "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }, { "label": "815-51-401 AI", "value": 3 }]

};

const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_FILTER:
      console.log('action', action)
      return { ...state, [action?.payload?.name]: action?.payload?.value }
    case FETCH_BIN_DATA_COUNT:
      return {
        ...state, binData: action.payload.binData,
        liftData: action.payload.liftData
      }
    default:
      return state;
  }
};
export default filterReducer;
