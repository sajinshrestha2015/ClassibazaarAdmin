let initialState = {
  response: { data: [], pageNumber: 0, totalData: 0, totalPage: 0 },
  isFetching: false,
  isError: false,
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case "GET_PRIVACY_POLICY_FETCHING_DATA_SUCCESS":
      return {
        ...state,
        response: action.payload,
        isFetching: false,
        isError: false,
      };
    case "GET_PRIVACY_POLICY_FETCHING_DATA_FAILURE":
      return {
        ...state,
        isError: action.payload,
        isFetching: false,
      };
    case "GET_PRIVACY_POLICY_FETCHING_DATA_ATTEMPT":
      return {
        ...state,
        isFetching: true,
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
