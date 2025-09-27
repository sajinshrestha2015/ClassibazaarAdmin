import {
  StyleSheet,
  Text,
  View,
  Image,
  Keyboard,
  Platform,
  BackHandler,
  Alert,
} from "react-native";
import React, { useState, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import * as assets from "@classibazaarnepal-one/assets";
import InputComponent from "@classibazaarnepal-one/appinputcomponent";
import InputPassword from "@classibazaarnepal-one/appinputpassword";
import CustomButton from "@classibazaarnepal-one/appbutton";
import { useDispatch } from "react-redux";
import { authTypes } from "../redux/reducer";
import {
  validationError,
  CustomAlert,
} from "@classibazaarnepal-one/helperfunctons";
import { store } from "@classibazaarnepal-one/app/src/redux/createStore";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import {
  isEmail,
  isEmpty,
  isPassword,
} from "@classibazaarnepal-one/validators";
import { useFocusEffect } from "@react-navigation/native";
import { Toast } from "react-native-toast-message/lib/src/Toast";
import DeviceInfo from "react-native-device-info";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const onSuccessfulLogin = async (setLoading, actions, cb = () => {}) => {
  const state = store.getState();
  setLoading(false);
  await AsyncStorage.removeItem("olaToken");
  // CustomAlert("Successfully logged in.", "success");
  cb();
};

const Login = ({ navigation }) => {
  const [btnVisible, setBtnVisible] = useState(true);
  const actions = useDispatch();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    // email: "bikash.suwal01@gmail.com",
    // password: "bikash123",
    username: "admin",
    password: "ad907*()^%_++",
    token: "abcd",
    type: "ios",
    unique_device_identifier: "21342rwerwe543fd",

    // email: "fayepi7512@djpich.com",
    // password: "Test@200",
  });
  const [errorData, setErrorData] = useState({
    username: "",
    password: "",
  });

  const onLogin = async () => {
    const errors = {
      username: isEmpty(formData.username),
      password: !isPassword(formData.password),
    };
    setErrorData(errors);
    if (Object.values(errors).includes(true)) {
      validationError(errors);
    } else {
      setLoading(true);

      AllActions(actions, {
        payload: formData,
        options: {
          baseUrl: "https://classibazaar.com.au/cbazaar_api/api/admin/",
          method: "post",
          endPoint: "/authenticate",
          types: authTypes.LOGIN,
          bearerToken: true,
          onSuccess: (data) => {
            setLoading(false);
            let profile = data?.data;

            if (!isEmpty(profile?.profile?.google_auth_secret_key)) {
              navigation.navigate("Authenticator", {
                accessToken: profile?.access_token,
                google_auth_secret_key:
                  profile?.profile?.google_auth_secret_key,
              });
              return;
            }
            onSuccessfulLogin(setLoading, actions, () =>
              navigation.navigate("Dashboard")
            );
          },
          onFailure: ({ response }) => {
            console.log(response, "asdfjkah");
            setLoading(false);
          },
          contentType: CONTENT_TYPE.JSON,
        },
      });
    }
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setBtnVisible(false); // or some other action
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setBtnVisible(true); // or some other action
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const onBack = () => {
    Alert.alert("Hold On!", "Are you sure you want to exit?", [
      {
        text: "Cancel",
        onPress: () => null,
        style: "cancel",
      },
      {
        text: "YES",
        onPress: () => {
          BackHandler.exitApp();
        },
      },
    ]);
    return true;
  };
  useFocusEffect(
    React.useCallback(() => {
      BackHandler.addEventListener("hardwareBackPress", onBack);
      return () => BackHandler.removeEventListener("hardwareBackPress", onBack);
    }, [])
  );

  return (
    <View style={assets.globalStyle.globalBg}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(6),
        }}
      >
        <View style={assets.globalStyle.itemInCenter}>
          <Image
            resizeMode="contain"
            source={assets.allImage.appLogo}
            style={styles.styleLogo}
          />
          <Text style={styles.styleTxt}>Login to your account</Text>
        </View>
        <View style={assets.globalStyle.margin}>
          <InputComponent
            title="Username"
            placeholder="Enter your username"
            value={formData.username}
            autoCapitalize="none"
            inputStyle={{
              borderColor: errorData.username ? "red" : assets.borderColor,
            }}
            onChangeText={(username) => {
              setFormData({
                ...formData,
                username,
              });
              setErrorData({
                ...errorData,
                username: false,
              });
            }}
            onBlur={() => {
              setErrorData({
                ...errorData,
                username: isEmpty(formData.username),
              });
            }}
            isError={errorData.username}
          />
          <InputPassword
            title="Password"
            placeholder="Enter password"
            styleView={{
              borderColor: errorData.password ? "red" : assets.borderColor,
            }}
            value={formData.password}
            placeholderTextColor={assets.neutral}
            onChangeText={(password) => {
              setFormData({
                ...formData,
                password,
              });
              setErrorData({
                ...errorData,
                password: false,
              });
            }}
            onBlur={() => {
              setErrorData({
                ...errorData,
                password: !isPassword(formData.password),
              });
            }}
            isError={errorData.password}
          />

          <CustomButton
            isLoading={loading}
            onPress={onLogin}
            isRectangle
            // disabled={
            //   formData.email === "" || formData.password === "" || isFetching
            // }
            styleBtn={{
              ...styles.styleBtn,
            }}
            text="Sign in"
          />
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  styleLogo: {
    ...assets.globalStyle.imageSize(wp(50)),
    marginTop: hp(-3),
  },
  styleTxt: { ...assets.globalTxt.heavyFont(wp(5.2)), marginTop: hp(-7) },
  styleBtn: { marginTop: hp(4) },
  styleTxt1: {
    ...assets.globalTxt.boldFont(wp(3.8)),
    textAlign: "center",
    color: assets.touchableTxt,
  },

  styleO: {
    ...assets.globalStyle.spaceRowItem,
    marginVertical: hp(3),
    width: wp(92),
  },
  styleO1: {
    width: wp(32),
    borderWidth: 0.5,
    borderColor: assets.borderColor,
    height: wp(0.1),
    backgroundColor: assets.borderColor,
  },
  txtB: {
    textAlign: "center",
    ...assets.globalTxt.regularFont(wp(3.8)),
    color: assets.neutralTxt,
  },
  styleS: {
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  styleS1: {
    width: wp(15),
    height: hp(5.5),
    ...assets.globalStyle.styleBorder,
    ...assets.globalStyle.itemInCenter,
    borderRadius: wp(3),
    marginRight: wp(2),
  },
  container1: {
    width: wp(43),
    alignSelf: "center",
    marginTop: hp(2),
  },
});
