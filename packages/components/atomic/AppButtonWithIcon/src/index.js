import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";

const ButtonWithIcon = ({
  txt = "hi",
  icon,
  onPress,
  styleBtn,
  styleBtnTxt,
  styleBtnIcon,
  loading = false,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      style={{
        paddingHorizontal: wp(3),
        paddingVertical: hp(2),
        borderRadius: wp(2),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        ...styleBtn,
      }}
    >
      {loading ? (
        <ActivityIndicator size={"small"} />
      ) : (
        <>
          <Image
            resizeMode="contain"
            source={icon}
            style={{
              ...assets.globalStyle.imageSize(wp(5)),
              //   tintColor: 'white',
              ...styleBtnIcon,
            }}
          />
          <Text
            style={{
              color: "white",
              ...assets.globalTxt.regularFont(wp(3.5)),
              marginLeft: wp(2),
              ...styleBtnTxt,
            }}
          >
            {txt}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export default ButtonWithIcon;
