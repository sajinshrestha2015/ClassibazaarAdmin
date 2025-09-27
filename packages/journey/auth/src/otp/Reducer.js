let initialState = {
  response: {},
  isFetching: false,
  isError: false,
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case "VALIDATE_OTP_FETCHING_DATA_ATTEMPT":
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case "VALIDATE_OTP_FETCHING_DATA_SUCCESS":
      return {
        ...state,
        response: action.payload,
        isFetching: false,
        isError: true,
      };
    case "VALIDATE_OTP_FETCHING_DATA_FAILURE":
      return {
        ...state,
        isFetching: false,
        isError: false,
      };
    case "CHANGE_PASSWORD_FETCHING_DATA_ATTEMPT":
      return {
        ...state,
        isFetching: true,
        isError: false,
      };
    case "CHANGE_PASSWORD_FETCHING_DATA_SUCCESS":
      return {
        ...state,
        // response: action.payload,
        isFetching: false,
        isError: true,
      };
    case "CHANGE_PASSWORD_FETCHING_DATA_FAILURE":
      return {
        ...state,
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
