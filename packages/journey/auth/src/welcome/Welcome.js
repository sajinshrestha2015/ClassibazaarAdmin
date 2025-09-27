import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
  Platform,
} from "react-native";
import React, { useState, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import CustomButton from "@classibazaarnepal-one/appbutton";
import HeadingText from "@classibazaarnepal-one/appheadingtext";
import RegisterOption from "./RegisterOptions";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { signIn } from "@classibazaarnepal-one/google-login/src";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import { authTypes } from "../redux/reducer";
import { signInApple, signInGoogle, socialAuthAPI } from "../login/Login";
import { Toast } from "react-native-toast-message/lib/src/Toast";
import { CONTENT_TYPE } from "@classibazaarnepal-one/react-api";
import { handleNotification } from "@classibazaarnepal-one/push-notification";

const Welcome = ({ navigation, ...props }) => {
  const actions = useDispatch();
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => {
    return {
      login: state.login,
    };
  });
  useEffect(async () => {
    actions({ type: "RESET_ALL_LOADING" });
    // handleNotification(props, actions, store, navigation);
  }, []);
  return (
    <View style={assets.globalStyle.globalBg}>
      <View style={assets.globalStyle.itemInCenter}>
        <Image
          resizeMode="contain"
          source={assets.allImage.appLogo}
          style={styles.styleLogo}
        />
        <HeadingText
          showImg={false}
          styleTxt1={styles.txtH}
          txt1="Welcome"
          txt2="back"
          txt3="Login to your account"
          styleTxt3={styles.txtH1}
        />
      </View>
      <View style={assets.globalStyle.margin}>
        <RegisterOption
          testID="welcome-google-btn"
          icon={assets.allImage.google}
          txt="Continue with Google"
          onPress={() => {
            signInGoogle((data) => {
              socialAuthAPI(setLoading, actions, data, navigation);
            });
          }}
        />
        {Platform.OS === "ios" && (
          <RegisterOption
            testID="welcome-apple-btn"
            icon={assets.allImage.apple}
            txt="Continue with Apple"
            onPress={() => {
              signInApple((data) => {
                socialAuthAPI(setLoading, actions, data, navigation, true);
              });
            }}
          />
        )}
        <View style={styles.styleO}>
          <View style={styles.styleO1} />
          <Text style={assets.globalTxt.regularFont()}>or Sign in with</Text>
          <View style={styles.styleO1} />
        </View>
        <CustomButton
          testID="welcome-signin-btn"
          onPress={() => navigation.navigate("Login")}
          isRectangle
          text="Sign in with Email Address"
        />
      </View>
      <View style={assets.globalStyle.itemInBottom}>
        <TouchableOpacity
          testID="welcome-signup-btn"
          onPress={() => navigation.navigate("CreateAccount")}
        >
          <Text style={styles.txtB}>
            Don’t have an account?
            <Text style={assets.globalTxt.boldFontTheme(wp(3.8))}>Sign up</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  styleLogo: {
    ...assets.globalStyle.imageSize(wp(50)),
    marginTop: hp(-3),
  },
  txtH: { marginTop: Platform.OS !== "ios" ? hp(-5) : undefined },
  txtH1: { textAlign: "center" },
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
  modalL: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    ...assets.globalStyle.itemInCenter,
  },
  modalL1: {
    backgroundColor: "white",
    paddingVertical: hp(3),
    paddingHorizontal: wp(6),
    width: wp(92),
    marginHorizontal: wp(4),
    borderRadius: wp(4),
    ...assets.globalStyle.itemInCenter,
  },
  modalTxtL: { textAlign: "center", ...assets.globalTxt.heavyFont(wp(5.8)) },
  modalTxtL1: {
    ...assets.globalTxt.regularFont(wp(3.8)),
    color: assets.neutral,
    textAlign: "center",
    marginTop: hp(2),
  },
  modalBtn: { width: wp(78), marginTop: hp(3) },
  modalBtn1: {
    width: wp(50),
    backgroundColor: "white",
    marginTop: hp(1),
  },
  modalBtnTxt: {
    color: assets.red,
    ...assets.globalTxt.boldFont(wp(3.8)),
  },
});
