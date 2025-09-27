import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import CustomButton from "@classibazaarnepal-one/appbutton";
import PropTypes from "prop-types";
import { NoSearch } from "../assets";
/**
 * @function NoData returns jsx element and take props
 * @param {object} props
 * @returns {JSX.Element}
 */
const NoData = ({
  icon = NoSearch,
  txt = "Please search using a keyword",
  txt1,
  showBtn = false,
  btnTxt,
  onpressBtn,
}) => {
  return (
    <View style={{ alignItems: "center", width: wp(60) }}>
      <Image
        resizeMode="contain"
        source={icon}
        style={{ ...assets.globalStyle.imageSize(wp(50)) }}
      />
      <Text
        style={{
          marginTop: hp(2),
          ...assets.globalTxt.heavyFont(wp(5)),
          textAlign: "center",
        }}
      >
        {txt}
      </Text>
      <Text
        style={{
          marginTop: hp(1),
          color: assets.neutral,
          ...assets.globalTxt.regularFont(wp(3.4)),
          textAlign: "center",
        }}
      >
        {txt1}
      </Text>
      {showBtn && (
        <CustomButton
          onPress={onpressBtn}
          isRectangle
          text={btnTxt}
          styleBtn={{
            marginTop: hp(3),
            alignSelf: "center",
            paddingHorizontal: wp(8),
          }}
          btnTxt={{ fontSize: wp(3) }}
        />
      )}
    </View>
  );
};
NoData.propTypes = {
  icon: PropTypes.string,
  txt: PropTypes.string,
  txt1: PropTypes.string,
  showBtn: PropTypes.bool,
  btnTxt: PropTypes.string,
  onpressBtn: PropTypes.func,
};
export default NoData;
