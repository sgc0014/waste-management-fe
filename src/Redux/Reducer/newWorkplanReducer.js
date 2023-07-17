const {
  CREATE_RULE,
  SET_NEW_WORKPLAN_ALL_FILTER,
  SET_PREVIEW_EDIT_STATUS,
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
  previewEditStatus: {
    enableEdit: false,
    activeTabEdit: null,
  },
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
    case SET_PREVIEW_EDIT_STATUS:
      console.log('sss', action.payload)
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
