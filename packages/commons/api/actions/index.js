import {
  AllApi,
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import Toast from "react-native-toast-message";
import { navigate } from "@classibazaarnepal-one/rootnavigation";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CustomAlert } from "@classibazaarnepal-one/helperfunctons";
/**
 * @function AllActions A function that is used to dispatch actions and also call api using the options in param1
 * @param {function} dispatch
 * @param {object} param1
 * @returns
 */
export const AllActions = async (
  dispatch,
  {
    payload = {},
    options = {
      baseUrl: "https:/api.techmeq.com.np/",
      method: "post",
      endPoint: "delivery-user/login",
      types: createRequestTypes("TEST"),
      bearerToken: false,
      onSuccess: false,
      onFailure: false,
      contentType: CONTENT_TYPE.JSON,
    },
  }
) => {
  dispatch({ type: options.types.REQUEST });
  try {
    const result = await AllApi({ options, payload: payload });
    console.log("Response API - " + options.endPoint, result);
    if (result) {
      if (options.onSuccess) {
        options.onSuccess(result);
      }
      dispatch({
        type: options.types.SUCCESS,
        payload: result?.data,
      });

      return result;
    }
  } catch (error) {
    if (error?.message == "Network Error") {
      Toast.show({
        type: "error",
        text1: "Please check your internet.",
      });
    }

    // console.log("Error API - " + options.endPoint, error?.response);
    if (error?.response?.data?.message) {
      Toast.show({ text1: error?.response?.data?.message, type: "error" });
    } else if (error?.response?.status == 500) {
      Toast.show({ text1: "Internal Server Error", type: "error" });
    }
    if (
      error?.response?.data?.code == 401 &&
      error?.response?.data?.message == "Authentication Failed"
    ) {
      console.log("ASdfad", await AsyncStorage.getItem("token"));
      AsyncStorage.clear();
      navigate("Login");
    }
    if (options.onFailure) {
      options.onFailure(error);
    }

    dispatch({
      type: options.types.FAIL,
      payload: error.response,
    });

    return error.response;
  }
};
