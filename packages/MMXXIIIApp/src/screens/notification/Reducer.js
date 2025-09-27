let initialState = {
  response: [],
  isFetching: false,
  notificationSettings: {
    email_notification_offer: "0",
    enable_offer: "0",
    monthly_newsletter: "0",
    profile_photo: "0",
    property_updates: "0",
    push_notification: "0",
    sale_result: "0",
    setting_id: "",
    user_id: "",
  },
  isError: false,
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case "GET_NOTIFICATION_FETCHING_DATA_SUCCESS":
      return {
        ...state,
        response: action.payload,
        isFetching: false,
        isError: false,
      };
    case "GET_NOTIFICATION_FETCHING_DATA_FAILURE":
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case "GET_NOTIFICATION_FETCHING_DATA_ATTEMPT":
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case "GET_NOTIFICATION_SETTINGS_FETCHING_DATA_SUCCESS":
      return {
        ...state,
        notificationSettings: action.payload,
        isFetching: false,
        isError: false,
      };
    case "GET_NOTIFICATION_SETTINGS_FETCHING_DATA_FAILURE":
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case "GET_NOTIFICATION_SETTINGS_FETCHING_DATA_ATTEMPT":
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case "CHANGE_NOTIFICATION_SETTINGS":
      return {
        ...state,
        notificationSettings: {
          ...state.notificationSettings,
          [action.payload.statusName]: action.payload.status,
        },
        isFetching: false,
        isError: false,
      };
    case "RESET_ALL_LOADING":
      return {
        ...state,
        isFetching: false,
        isError: false,
      };
    case "LOGOUT_FETCHING_DATA_SUCCESS":
      return initialState;

    default:
      return state;
  }
}
