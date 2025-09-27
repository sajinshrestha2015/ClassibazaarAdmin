import { Text, View, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import { styles } from "./AppViewWithIconL.styles";
//iconL = icon in left
/**
 * @function AppViewWithIconL receives props and returns jsx element
 * @param {object} props
 * @returns {JSX.Element}
 */
const AppViewWithIconL = ({
  title,
  showTitle = true,
  isRequired = false,
  txt,
  titleTxt,
  styleView,
  styleTxt,
  icon,
  onPress,
  styleIcon,
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: assets.allFont.medium,
            fontSize: wp(3.8),
            marginTop: hp(2),
            ...titleTxt,
          }}
        >
          {title}
          {isRequired && <Text style={{ color: "red" }}>*</Text>}
        </Text>
      )}

      <TouchableOpacity
        onPress={onPress}
        style={[styles.inputView, { ...styleView }]}
      >
        <Image
          resizeMode="contain"
          source={icon}
          style={[styles.styleImg1, { ...styleIcon }]}
        />
        <Text
          style={{
            ...assets.globalTxt.regularFont(wp(3.5)),
            color: assets.neutral,
            marginLeft: wp(3),
            ...styleTxt,
          }}
        >
          {txt}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
AppViewWithIconL.propTypes = {
  title: PropTypes.string,
  showTitle: PropTypes.bool,
  isRequired: PropTypes.bool,
  txt: PropTypes.string,
  titleTxt: PropTypes.string,
  styleView: PropTypes.object,
  styleTxt: PropTypes.object,
  icon: PropTypes.string,
  onPress: PropTypes.func,
  styleIcon: PropTypes.object,
};
export default AppViewWithIconL;
