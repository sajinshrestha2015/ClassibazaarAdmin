/**
 * _auth.js replacement
 */
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { isUndefined, isEmpty } from "lodash";
// import {navigate} from "../../constants/RootNavigation';
axios.defaults.timeout = 30000;

export const CONTENT_TYPE = {
  JSON: "application/json",
  FORM_DATA: "multipart/form-data",
  URL_ENCODED: "application/x-www-form-urlencoded",
};
/**
 * @function HeaderData a functions that saves the bearer token found in login to async storage so that other api can use the same token
 * @param {Enumerator} contentType
 * @param {string} bearerToken
 * @returns {object}
 */
export const HeaderData = async (
  contentType = CONTENT_TYPE.JSON,
  bearerToken = false
) => {
  const token =
    bearerToken === true || bearerToken === false
      ? await AsyncStorage.getItem("token")
      : bearerToken;
  if (token == null) {
    return {
      "Content-Type": contentType,
    };
  } else if (contentType) {
    return {
      Authorization: "Bearer " + token,
      "Content-Type": contentType,
    };
  } else {
    return {
      Authorization: "Bearer " + token,
      "Content-Type": contentType,
    };
  }
};
/**
 * @function AllApi a functions that can be use to call any api with any method at any end point, with any payload or content-type and bearer token
 * @param {object} action
 * @returns
 */
export const AllApi = async (
  action = {
    options: {
      baseUrl: "https:/api.techmeq.com.np/",
      method: "post",
      endPoint: "v1/api/categories",
      types: {},
      bearerToken: false,
      onSuccess: () => console.log("hello"),
      onFailure: () => console.log("adf"),
      contentType: false,
    },
    payload: {},
  }
) => {
  let endPoint = action?.options?.baseUrl + action?.options?.endPoint;
  let response = null;
  if (action?.options?.method == "POST" || action?.options?.method == "post") {
    response = await axios.post(endPoint, action?.payload, {
      headers: await HeaderData(
        action?.options?.contentType,
        action?.options?.bearerToken
      ),
    });
  } else if (
    action?.options?.method == "PUT" ||
    action?.options?.method == "put"
  ) {
    response = await axios.put(endPoint, action?.payload, {
      headers: await HeaderData(
        action?.options?.contentType,
        action?.options?.bearerToken
      ),
    });
  } else if (
    action?.options?.method == "DELETE" ||
    action?.options?.method == "delete"
  ) {
    response = await axios.delete(endPoint, {
      params: { ...action?.options?.params },
      headers: await HeaderData(
        action?.options?.contentType,
        action?.options?.bearerToken
      ),
    });
  } else if (
    action?.options?.method === false &&
    typeof action?.options?.endPoint == "function"
  ) {
    response = await action?.options?.endPoint();
  } else {
    response = await axios.get(endPoint, {
      params: { ...action?.payload },
      headers: await HeaderData(
        action?.options?.contentType,
        action?.options?.bearerToken
      ),
      // timeout: 120000,
    });
  }
  if (action?.options?.bearerToken === true) {
    if (!isUndefined(response?.data?.access_token)) {
      await AsyncStorage.setItem("token", response?.data?.access_token);
    } else if (!isUndefined(response?.data?.token)) {
      await AsyncStorage.setItem("token", response?.data?.token);
    } else if (!isUndefined(response?.data?.accessToken)) {
      await AsyncStorage.setItem("token", response?.data?.accessToken);
    } else if (!isUndefined(response?.data?.AccessToken)) {
      await AsyncStorage.setItem("token", response?.data?.AccessToken);
    }
  }
  console.log(response, "slfjsl");
  return response;
};
/**
 * @function findAsyncToken can be used to get the token from the asyncstorage
 * @returns {Promise<string>}
 */
export const findAsyncToken = async () => {
  const token = await AsyncStorage.getItem("token");
  if (isEmpty(token)) {
    throw new Error("error");
  } else {
    return token;
  }
};

/**
 * @function createRequestTypes to create a types that can be standarized for dispatch
 * @param {string} action A value that is to be created into actions
 * @returns {object} object with _request,_success,_fail
 */
export const createRequestTypes = (action) => {
  return {
    REQUEST: `${action}_request`,
    SUCCESS: `${action}_success`,
    FAIL: `${action}_failure`,
  };
};
