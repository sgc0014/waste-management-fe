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
} from "../Action/types.js";

const initialState = {
  destinations: ['Tel aviv1',
    'Tel aviv2',
    'Tel aviv3',
    'Tel aviv4',
    'Tel aviv5',
    'Tel aviv6'
  ],
  zones: ['Ha Nam, Viet Nam1',
    'Ha Nam, Viet Nam2',
    'Ha Nam, Viet Nam3',

  ],
  vechiles: ['Vechile1',
    'Vechile2',
    'Vechile3',

  ],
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
  }

};

const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_FILTER:
      console.log('action', action)
      return { ...state, [action?.payload?.name]: action?.payload?.value }

    default:
      return state;
  }
};
export default filterReducer;
