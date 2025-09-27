import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";
import React from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import { Back } from "../assets";
/**
 * @function HeadingText component that receives props as a param and return a jsx element
 * @param {object} props
 * @returns {JSX.Element}
 */
const HeadingText = ({
  txt1,
  txt2,
  txt3,
  styleTxt1,
  styleTxt2,
  styleTxt3,
  showTxt3 = true,
  isMark = true,
  onpressBack,
  showImg = true,
  leftImg = Back,
  containerStyle,
}) => {
  return (
    <View style={containerStyle}>
      {showImg && (
        <TouchableOpacity style={{ width: wp(7) }} onPress={onpressBack}>
          <Image source={leftImg} style={assets.globalStyle.imageSize(wp(6))} />
        </TouchableOpacity>
      )}
      <Text
        style={{
          fontFamily: assets.fontFamily.heavy,
          marginTop: hp(1),
          fontSize: wp(7),
          ...styleTxt1,
          color: "black",
        }}
      >
        {txt1}
        <Text style={{ color: assets.theme, ...styleTxt2 }}>
          {" "}
          {""}
          {txt2}
          {isMark && <Text>!</Text>}
        </Text>
      </Text>
      {showTxt3 && (
        <Text
          style={{
            ...assets.globalTxt.regularFont(wp(3.8)),
            marginTop: hp(0.5),
            ...styleTxt3,
          }}
        >
          {txt3}
        </Text>
      )}
    </View>
  );
};
HeadingText.propTypes = {
  txt1: PropTypes.string,
  txt2: PropTypes.string,
  txt3: PropTypes.string,
  styleTxt1: PropTypes.object,
  styleTxt2: PropTypes.object,
  styleTxt3: PropTypes.object,
  showTxt3: PropTypes.bool,
  isMark: PropTypes.bool,
  onpressBack: PropTypes.func,
  showImg: PropTypes.bool,
  leftImg: PropTypes.string,
  containerStyle: PropTypes.object,
};

export default HeadingText;
