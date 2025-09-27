import React from "react";
import { Image, TouchableOpacity, View, Text, Platform } from "react-native";
import Toast from "react-native-toast-message";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import { styles } from "./ToastPopup.styles";
import { Alert, Check, Close } from "../assets/icons";

const ToastPopup = ({ ...props }) => {
  const ToastView = ({ text1, type }) => {
    return (
      <View
        style={[
          styles.toastContainer,
          {
            zIndex: 9999,
            backgroundColor: type === "error" ? assets.red : assets.green,
          },
        ]}
        {...props}
      >
        <Image
          source={type === "error" ? Alert : Check}
          style={[
            styles.iconStyle,
            type === "error" && { tintColor: undefined },
          ]}
        />

        <View style={{ flex: 1, marginLeft: wp(8), justifyContent: "center" }}>
          <Text style={styles.textStyle} numberOfLines={3}>
            {text1}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.closeButtonContainer}
          onPress={() => Toast.hide()}
        >
          <Image source={Close} style={styles.iconStyle} />
        </TouchableOpacity>
      </View>
    );
  };

  const toastConfig = {
    success: ({ text1, props }) => (
      <ToastView text1={text1} type={"success"} {...props} />
    ),
    error: ({ text1, props }) => (
      <ToastView text1={text1} type={"error"} {...props} />
    ),
  };
  return (
    <Toast
      config={toastConfig}
      {...props}
      visibilityTime={3000}
      topOffset={Platform.OS == "android" ? 0 : undefined}
    />
  );
};

export default ToastPopup;
