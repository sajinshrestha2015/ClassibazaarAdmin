import { combineReducers } from "redux";

import { AuthReducer } from "@classibazaarnepal-one/auth";

//import jobCategoryReducer from "../screens//jobsHomeTab/jobCategoryList/Reducer";
// import LoginReducer from '../screens/login/Reducer';
// import NotificationReducer from '../screens/account/notifications/Reducer';
// import TermAndPolicyReducer from '../screens/account/privacyPolicy/Reducer';
const rootReducer = combineReducers({
  blank: (state = null) => state,
  auth: AuthReducer,

  // jobCategory: jobCategoryReducer,
  // noti: NotificationReducer,
  // termsAndPrivacy: TermAndPolicyReducer,
});

export default rootReducer;
