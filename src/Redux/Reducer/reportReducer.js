import {
  FILTER_REPORT_DATA,
  FILTER_REPORT_DATA_FAIL,
  FILTER_REPORT_DATA_START,
  SET_FILTER_REPORT
} from "../Action/types.js";

const initialState = {
  loading: false,
  totalPage: 1,
  rowsPerPage: 10,
  order: 'asc',
  events: [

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


};

const reportReducer = (state = initialState, action) => {
  switch (action.type) {

    case SET_FILTER_REPORT:
      return { ...state, [action?.payload?.name]: action?.payload?.value, loading: false }

    case FILTER_REPORT_DATA_START:
      return {
        ...state,
        loading: true,
      }
    case FILTER_REPORT_DATA_FAIL:
      return {
        ...state,
        loading: false,
      }
    case FILTER_REPORT_DATA:
      return {
        ...state,
        loading: false,
        events: action.payload.events,
        total:action.payload.total

      }
    default:
      return state;
  }
};
export default reportReducer;
