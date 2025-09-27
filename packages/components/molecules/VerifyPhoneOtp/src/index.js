import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState, useRef, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import CustomButton from "@classibazaarnepal-one/appbutton";
import OtpCodeInput from "@classibazaarnepal-one/appotpcodeinput";
import HeadingText from "@classibazaarnepal-one/appheadingtext";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import { useDispatch } from "react-redux";
import { set } from "lodash";
import { Toast } from "react-native-toast-message/lib/src/Toast";
const VerifyPhoneOtp = ({ navigation, route }) => {
  const { mobile } = route.params;
  const dispatch = useDispatch();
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
  const [count, setCount] = useState(60);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (count > 0) {
      setTimeout(() => {
        setCount(count - 1);
      }, 1000);
    }
  }, [count]);

  const resendOtp = () => {
    AllActions(dispatch, {
      payload: { mobile_number: mobile },
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
        method: "post",
        endPoint: "/v3/verify_mobile",
        types: createRequestTypes("VERIFY_MOBILE"),
        bearerToken: false,
        onSuccess: (data) => {
          setCount(60);
        },
        onFailure: (data) => {},
        contentType: CONTENT_TYPE.JSON,
      },
    });
  };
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
            color: "black",
          }}
        >
          {`A text message with 4-digit verification code was just sent to `}
          <Text style={styles.headerTxt3}>{mobile}</Text>
        </Text>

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
          <TouchableOpacity onPress={resendOtp}>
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
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={resendOtp}>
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
          isLoading={loading}
          onPress={() => {
            if (!code0 && !code1 && !code2 && !code3) {
              Toast.show({
                text1: "OTP field should not be empty.",
                type: "error",
              });
              return;
            }
            setLoading(true);
            AllActions(dispatch, {
              payload: { code: `${code0}${code1}${code2}${code3}`, status: 1 },
              options: {
                baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
                method: "post",
                endPoint: "/v3/add_code",
                types: createRequestTypes("VERIFY_PHONE"),
                bearerToken: false,
                onSuccess: (data) => {
                  setLoading(false);
                  navigation.goBack();
                  dispatch({
                    type: "VERIFY_PHONE",
                    payload: { mobile, verified: 1 },
                  });
                },
                onFailure: (data) => {
                  setLoading(false);
                },
                contentType: CONTENT_TYPE.JSON,
              },
            });
          }}
          isRectangle
          styleBtn={styles.styleBtn}
          text="Verify"
        />
        <View style={{ alignItems: "center", marginTop: hp(4) }}>
          <TouchableOpacity onPress={() => navigation.goBack(null)}>
            <Text style={assets.globalTxt.regularFont()}>
              Didn’t receive the code?
            </Text>
            <Text style={styles.txtB}>Edit Phone Number</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default VerifyPhoneOtp;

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
    color: assets.touchableTxt,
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
