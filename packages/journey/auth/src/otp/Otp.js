import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState, useRef, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import CustomButton from "@classibazaarnepal-one/appbutton";
import OtpCodeInput from "@classibazaarnepal-one/appotpcodeinput";
import HeadingText from "@classibazaarnepal-one/appheadingtext";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import { useDispatch } from "react-redux";
import { CustomAlert } from "@classibazaarnepal-one/helperfunctons";
import Toast from "react-native-toast-message";
const Otp = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const input1 = useRef();
  const input2 = useRef();
  const input3 = useRef();
  const input4 = useRef();
  const input5 = useRef();
  const input6 = useRef();
  const [code0, setCode0] = useState(null);
  const [code1, setCode1] = useState(null);
  const [code2, setCode2] = useState(null);
  const [code3, setCode3] = useState(null);
  const [code4, setCode4] = useState(null);
  const [code5, setCode5] = useState(null);
  const [count, setCount] = useState(60);
  const [loading, setLoading] = useState(false);

  const onVerify = () => {
    let payload = {
      email,
      code: `${code0}${code1}${code2}${code3}`,
    };
    if (!code0 && !code1 && !code2 && !code3) {
      CustomAlert("OTP field should not be empty.", "danger");
      return;
    }
    setLoading(true);
    console.log(payload);
    AllActions(dispatch, {
      payload: { ...payload },
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
        method: "post",
        endPoint: "/v3/verify_user",
        types: createRequestTypes("VERIFY_PASSWORD"),
        bearerToken: false,
        onSuccess: (data) => {
          navigation.navigate("ResetPassword", { ...payload });
          setLoading(false);
        },
        onFailure: (data) => {
          setLoading(false);
        },
        contentType: CONTENT_TYPE.JSON,
      },
    });
  };

  useEffect(() => {
    if (count > 0) {
      setTimeout(() => {
        setCount(count - 1);
      }, 1000);
    }
  }, [count]);
  const { email, code } = route.params;
  return (
    <View style={assets.globalStyle.globalBg}>
      <View style={assets.globalStyle.margin}>
        <HeadingText
          onpressBack={() => navigation.goBack(null)}
          txt1="OTP"
          txt2="Verification"
          showTxt3={false}
          txt3="A text message with 4-digit verification code was just sent to"
        />
        <Text
          style={{
            ...styles.headerTxt3,
            ...assets.globalTxt.regularFont(wp(3.8)),
          }}
        >
          {`A text message with `}
          {/* <Text testID="otp-code-text" style={styles.headerTxt3}>
            {code}
          </Text> */}
          {` 4-digit verification code was just sent to `}
          <Text style={styles.headerTxt3}>{email}</Text>
        </Text>

        <View
          style={[
            assets.globalStyle.spaceRowItem,
            { justifyContent: "space-around" },
          ]}
        >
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
            inputRef={input4}
            onSubmitEditing={() => input5.current.focus()}
            onChangeText={(val) => {
              setCode3(val);
              // if (val != "") {
              //   input5.current.focus();
              // }
            }}
          />
          {/* <OtpCodeInput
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
          /> */}
        </View>

        {count !== 0 ? (
          <Text
            style={{
              ...styles.styleTxt,
            }}
          >
            Resend Code in {""}
            <Text style={assets.globalTxt.redTxt}>
              {count === 60 ? "00:60" : count === 0 ? "00:00" : `00:${count}`}
            </Text>
          </Text>
        ) : (
          <TouchableOpacity
            onPress={() => {
              AllActions(dispatch, {
                payload: { email },
                options: {
                  baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
                  method: "post",
                  endPoint: "/v3/forgot_password",
                  types: createRequestTypes("FORGOT_PASSWORD"),
                  bearerToken: false,
                  onSuccess: (data) => {
                    console.log(data?.data?.message);
                    Toast.show({
                      text1:
                        data?.data?.message || "OTP has been sucessfully sent.",
                      type: "success",
                    });
                    setCount(60);
                  },
                  onFailure: (data) => {},
                  contentType: CONTENT_TYPE.JSON,
                },
              });
            }}
          >
            <Text
              style={{
                ...styles.styleTxt,
              }}
            >
              Resend Code
            </Text>
          </TouchableOpacity>
        )}

        <CustomButton
          onPress={onVerify}
          isLoading={loading}
          isRectangle
          styleBtn={styles.styleBtn}
          text="Verify"
        />
        <View style={{ alignItems: "center", marginTop: hp(4) }}>
          <TouchableOpacity onPress={() => navigation.goBack(null)}>
            <Text style={assets.globalTxt.regularFont()}>
              Didn’t receive the code?
            </Text>
            <Text style={styles.txtB}>Change option</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Otp;

const styles = StyleSheet.create({
  headerTxt: {
    fontFamily: assets.fontFamily.bold,
    fontSize: wp(6),
    marginTop: hp(3),
    color: assets.heading,
    marginBottom: hp(3),
  },
  headerTxt1: { color: assets.secondary },
  headerTxt2: {
    fontFamily: assets.fontFamily.regular,
    color: assets.subTitle,
    marginTop: hp(2),
  },
  headerTxt3: {
    ...assets.globalTxt.boldFont(wp(3.5)),
    marginTop: hp(1),
  },
  styleTxt: {
    ...assets.globalTxt.boldFont(wp(3.8)),
    textAlign: "center",
    marginTop: hp(3),
    color: assets.touchableTxt,
  },
  styleTxt1: { color: assets.theme },
  styleBtn: { marginTop: hp(4) },
  styleModal: { flex: 1, backgroundColor: "white" },
  ModalTxt: {
    fontFamily: assets.fontFamily.bold,
    color: assets.heading,
    textAlign: "center",
    marginTop: hp(15),
    fontSize: wp(7),
  },
  ModalTxt1: { color: assets.theme },
  txtB: {
    ...assets.globalTxt.boldFont(wp(3.8)),
    marginTop: hp(1),
    color: assets.touchableTxt,
    textAlign: "center",
  },
});
