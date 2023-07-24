import moment from "moment";

const {
  CREATE_RULE,
  SET_NEW_WORKPLAN_ALL_FILTER,
  SET_PREVIEW_EDIT_STATUS,
  FETCH_WORKPLAN_START,
  FETCH_WORKPLAN_SUCCESS,
  EXPAND_STATUS,
  SET_WHERE,
} = require("../Action/types");

const initialState = {
  ruleList: [
    {
      ruleName: "",
      data: [
        {
          type: "",
          data: [],
        },
      ],
    },
  ],
  type: [],
  selectedDate: {
    name: "Exact Dates",
    dateFrom: moment("2023-01-01").startOf("year").format("YYYY-MM-DD"),
    dateTo: moment("2023-01-01").endOf("year").format("YYYY-MM-DD"),
  },
  workplanList: [],

  previewEditStatus: {
    enableEdit: false,
    activeTabEdit: null,
  },
  expandStatus: false,
  selectedCity: [],
  selectedLocation: [],
  selectedZone: [],
  searchCity: [],
  page: 1,
  search: '',
  searchType: '',
  dateFrom: moment("2023-01-01").startOf("year").format("YYYY-MM-DD"),
  dateTo: moment("2023-01-01").endOf("year").format("YYYY-MM-DD"),

};

const newWorkplanReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_RULE:
      return {
        ...state,
        ruleList: action.payload,
      };
    default:
      return state;

    case SET_NEW_WORKPLAN_ALL_FILTER:
      return {
        ...state,
        ...action.payload,
      };

    case FETCH_WORKPLAN_START:
      return {
        ...state,
        loading: true,
      };

    case FETCH_WORKPLAN_SUCCESS:
      return {
        ...state,
        loading: false,
        workplanList: action.payload,
      };
    case EXPAND_STATUS:
      return {
        ...state,
        expandStatus: action.payload,
      };

    case SET_PREVIEW_EDIT_STATUS:
      console.log("sss", action.payload);
      return {
        ...state,
        previewEditStatus: {
          enableEdit: action.payload.enable,
          activeTabEdit: action.payload.expand,
        },
      };
  }
};

export default newWorkplanReducer;
