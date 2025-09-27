import React, { useState, useRef } from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { useDispatch } from "react-redux";
import { isEmpty } from "lodash";

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import CustomButton from "@classibazaarnepal-one/appbutton";
import { CustomAlert } from "@classibazaarnepal-one/helperfunctons";
import OtpCodeInput from "@classibazaarnepal-one/appotpcodeinput";
import Toast from "react-native-toast-message";

const Authenticator = ({ navigation, route }) => {
  const actions = useDispatch();

  const [formData, setFormData] = useState({
    token: "",
  });

  const [errorData, setErrorData] = useState({
    token: false,
  });
  const [loading, setLoading] = useState(false);
  const [goToLoading, setGoToLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const input1 = useRef();
  const input2 = useRef();
  const input3 = useRef();
  const input4 = useRef();
  const input5 = useRef();
  const input6 = useRef();
  const [code0, setCode0] = useState("");
  const [code1, setCode1] = useState("");
  const [code2, setCode2] = useState("");
  const [code3, setCode3] = useState("");
  const [code4, setCode4] = useState("");
  const [code5, setCode5] = useState("");
  return (
    <View style={[styles.container, { backgroundColor: assets.white }]}>
      <TouchableOpacity
        style={{ padding: wp(2) }}
        onPress={() => navigation.goBack()}
      >
        <Image
          source={assets.allImage.left}
          style={{ width: wp(6), height: wp(8) }}
        />
      </TouchableOpacity>
      <ScrollView
        style={styles.container1}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.styleTxt}>
          {!showForgotPassword
            ? "Use google authenticator and authenticate"
            : "Please enter the code recieved in your registered email"}
        </Text>
        <View style={styles.container2}>
          <Text style={styles.styleTxt1}>Token</Text>
          {/* <View
            style={[
              styles.container3,
              errorData.email && {
                borderColor: assets.errorData,
                borderWidth: 1,
              },
            ]}
          >
            <TextInput
              autoFocus={true}
              keyboardType="number-pad"
              placeholder="Token"
              value={formData.token}
              onChangeText={(token) => {
                setFormData({ ...formData, token });
                setErrorData({ ...errorData, token: false });
              }}
              style={styles.styleTxtInput}
              onSubmitEditing={() =>
                setErrorData({
                  ...errorData,
                  token: isEmpty(formData.token),
                })
              }
              onBlur={() =>
                setErrorData({
                  ...errorData,
                  token: isEmpty(formData.token),
                })
              }
            />
            <Image
              resizeMode="contain"
              style={styles.styleImg}
              source={assets.allImage.lock}
            />
          </View> */}
        </View>
        <View style={assets.globalStyle.spaceRowItem}>
          <OtpCodeInput
            value={code0}
            inputRef={input1}
            onSubmitEditing={() => input2.current.focus()}
            onChangeText={(val) => {
              setCode0(val);
              if (val != "") {
                input2.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({ nativeEvent }) => {
              if (nativeEvent.key === "Backspace") {
                input1.current.focus();
              }
            }}
            inputRef={input2}
            value={code1}
            onSubmitEditing={() => input3.current.focus()}
            onChangeText={(val) => {
              setCode1(val);
              if (val != "") {
                input3.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({ nativeEvent }) => {
              if (nativeEvent.key === "Backspace") {
                input2.current.focus();
              }
            }}
            inputRef={input3}
            value={code2}
            onSubmitEditing={() => input4.current.focus()}
            onChangeText={(val) => {
              setCode2(val);
              if (val != "") {
                input4.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({ nativeEvent }) => {
              if (nativeEvent.key === "Backspace") {
                input3.current.focus();
              }
            }}
            value={code3}
            inputRef={input4}
            onSubmitEditing={() => input5.current.focus()}
            onChangeText={(val) => {
              setCode3(val);
              if (val != "") {
                input5.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({ nativeEvent }) => {
              if (nativeEvent.key === "Backspace") {
                input4.current.focus();
              }
            }}
            inputRef={input5}
            onSubmitEditing={() => input6.current.focus()}
            onChangeText={(val) => {
              setCode4(val);
              if (val != "") {
                input6.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({ nativeEvent }) => {
              if (nativeEvent.key === "Backspace") {
                input5.current.focus();
              }
            }}
            inputRef={input6}
            onSubmitEditing={() => ""}
            onChangeText={(val) => setCode5(val)}
          />
        </View>

        <CustomButton
          // onPress={() => navigation.navigate('Dashboard')}
          onPress={async () => {
            if (!code0 && !code1 && !code2 && !code3 && code4 && code5) {
              Toast.show({
                text1: "OTP field should not be empty.",
                type: "error",
              });
              return;
            }
            let token = `${code0}${code1}${code2}${code3}${code4}${code5}`;
            // await AsyncStorage.setItem('token', route.params.accessToken);
            // setLoading(false);
            // navigation.navigate('Dashboard');
            // return;

            if (!showForgotPassword) {
              setLoading(true);
              await AsyncStorage.setItem("token", route.params.accessToken);

              AllActions(actions, {
                payload: { token },
                options: {
                  baseUrl: "https://classibazaar.com.au/cbazaar_api/api/admin/",
                  method: "post",
                  endPoint: `/login_2fa`,
                  types: createRequestTypes("GET_AUTHENTICATION"),
                  bearerToken: false,
                  onSuccess: async (response) => {
                    setLoading(false);
                    console.log(route, "routesss", response);
                    await AsyncStorage.setItem(
                      "token",
                      route.params.accessToken
                    );
                    setLoading(false);
                    navigation.navigate("Dashboard");
                  },
                  onFailure: () => {
                    setLoading(false);
                  },
                  contentType: CONTENT_TYPE.JSON,
                },
              });
            } else {
              setLoading(true);
              await AsyncStorage.setItem("token", route.params.accessToken);

              AllActions(actions, {
                payload: formData,
                options: {
                  baseUrl: "https://classibazaar.com.au/cbazaar_api/api/admin/",
                  method: "post",
                  endPoint: `/verify_email`,
                  types: createRequestTypes("GET_AUTHENTICATION_EMAIL"),
                  bearerToken: false,
                  onSuccess: async (response) => {
                    await AsyncStorage.setItem(
                      "token",
                      route.params.accessToken
                    );
                    setLoading(false);
                    navigation.navigate("Dashboard");
                  },
                  onFailure: () => {
                    setLoading(false);
                  },
                  contentType: CONTENT_TYPE.JSON,
                },
              });
            }
          }}
          isRectangle
          text="VERIFY"
          styleBtn={styles.container5}
          isLoading={loading}
        />
        <TouchableOpacity
          onPress={() => {
            if (!showForgotPassword) {
              setLoading(true);
              AllActions(actions, {
                payload: formData,
                options: {
                  baseUrl: "https://classibazaar.com.au/cbazaar_api/api/admin/",
                  method: "get",
                  endPoint: `/verify_email`,
                  types: createRequestTypes("AUTHENTICATION_EMAIL"),
                  bearerToken: route.params.accessToken,
                  onSuccess: async (response) => {
                    setLoading(false);
                    setShowForgotPassword(true);
                    CustomAlert(res?.message, "success");
                  },
                  onFailure: () => {
                    setLoading(false);
                  },
                  contentType: CONTENT_TYPE.JSON,
                },
              });
            } else {
              setShowForgotPassword(false);
            }
          }}
          style={{ alignSelf: "flex-end", paddingTop: hp(1) }}
        >
          <Text style={{ color: assets.blue }}>
            {!showForgotPassword ? "Verify via email?" : "Use authenticator?"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Authenticator;

const styles = StyleSheet.create({
  styleTxt2: {
    color: assets.theme,
    textAlign: "center",
    marginTop: hp(12),
  },
  container: { ...assets.globalStyle.bg },
  container1: { marginHorizontal: wp(5), marginTop: hp(7) },
  container2: { marginTop: hp(8) },
  container3: {
    borderWidth: 1.5,
    borderColor: assets.theme,
    borderRadius: wp(3),
    height: hp(7.5),
    width: wp(90),
    marginTop: hp(1),
    ...assets.globalStyle.spaceRowItem,
    paddingHorizontal: wp(3),
  },
  container4: { marginTop: hp(3) },
  container5: {
    marginTop: hp(7),
    height: hp(7),
    width: wp(90),
  },

  styleTxt: {
    color: assets.theme,
    fontSize: wp(5.5),
  },
  styleTxt1: {
    color: assets.darkGrey,
  },
  styleTxtInput: { width: wp(70) },

  styleImg: { height: wp(7), width: wp(7), tintColor: "#1F1F1F" },
  styleImg1: { height: wp(6), width: wp(6), tintColor: "#1F1F1F" },
});
