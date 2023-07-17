const { CREATE_RULE, SET_NEW_WORKPLAN_ALL_FILTER } = require("../Action/types");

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
  type: []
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
  }
};

export default newWorkplanReducer;
