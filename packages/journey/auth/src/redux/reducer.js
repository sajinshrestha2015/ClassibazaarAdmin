import { CustomAlert } from "@classibazaarnepal-one/helperfunctons";
import { createRequestTypes } from "@classibazaarnepal-one/react-api";
let initialState = {
  response: {
    ads: 0,
    featured: 0,
    inactive: 0,
    agent_requests: 0,
    total_reports: 0,
    pending_reports: 0,
    total_users: 0,
    total_users_today: 0,
    site_views: {
      mon: "2",
      tues: "0",
      wed: "0",
      thus: "0",
      fri: "0",
      sat: "0",
      sun: "2",
    },
  },
  profile: {
    added_date: "",
    code: "",
    email: "",
    first_name: "",
    google_auth_secret_key: "",
    image: "",
    is_code_used: "",
    last_name: "",
    password: "",
    phone: "",
    status: "",
    thumbnail: "",
    user_group: "",
    user_name: "",
    userid: "",
  },

  notifications: {
    current_page: 1,
    has_next_page: false,
    no_of_unseen: 1,
    notifications: [],
  },
};
export const authTypes = {
  LOGIN: createRequestTypes("LOGIN"),
  SOCIAL_LOGIN_GOOGLE: createRequestTypes("SOCIAL_LOGIN_GOOGLE"),
  UPDATE_PROFILE: createRequestTypes("UPDATE_PROFILE"),
  UPLOAD_PROFILE: createRequestTypes("UPLOAD_PROFILE"),
  GET_MYADS: createRequestTypes("GET_MYADS"),
  GET_INVITE_LINK: createRequestTypes("GET_INVITE_LINK"),
  GET_HOME: createRequestTypes("GET_HOME"),
  GET_WISHLIST: createRequestTypes("GET_WISHLIST"),
  DELETE_WISHLIST: createRequestTypes("DELETE_WISHLIST"),
  ADD_WISHLIST: createRequestTypes("ADD_WISHLIST"),
  GET_OFFER_MESSAGES: createRequestTypes("GET_OFFER_MESSAGES"),
  GET_OFFER_LIST_BY_ID: createRequestTypes("GET_OFFER_LIST_BY_ID"),
  GET_CHAT: createRequestTypes("GET_CHAT"),
  POST_CHAT: createRequestTypes("POST_CHAT"),
  GET_NOTIFICATION: createRequestTypes("GET_NOTIFICATION"),
};
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case authTypes.LOGIN.SUCCESS:
      return {
        ...state,
        profile: action.payload.profile,
      };
    case authTypes.SOCIAL_LOGIN_GOOGLE.SUCCESS:
      return {
        ...state,

        profile: action.payload.profile,
      };
    case authTypes.UPDATE_PROFILE.SUCCESS:
      return {
        ...state,
        profile: action.payload.profile,
      };
    case authTypes.UPLOAD_PROFILE.SUCCESS:
      return {
        ...state,
        profile: {
          ...state.profile,
          image: action.payload.source.image_name,
          thumbnail: action.payload.source.thumbnail_name,
        },
      };

    case authTypes.GET_HOME.SUCCESS:
      return {
        ...state,
        response: action.payload,
      };
    case "SAVE_TOKEN_FCM":
      return {
        ...state,
        notification: {
          ...action.payload,
        },
      };

    case "RECENT_SEARCH":
      const filterArr = state.recentSearches.filter(
        (x) => x.address !== action.payload.address
      );
      let arr = [];

      arr = [action.payload, ...filterArr];
      console.log("hell");
      return {
        ...state,
        recentSearches: arr,
      };

    case "RESET_ALL_LOADING":
      return {
        ...state,
      };

    default:
      return state;
  }
}
