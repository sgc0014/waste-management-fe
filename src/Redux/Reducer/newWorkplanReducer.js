const { CREATE_RULE } = require("../Action/types");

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
  }
};

export default newWorkplanReducer;
