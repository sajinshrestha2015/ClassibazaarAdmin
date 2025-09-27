import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import React, { useState } from "react";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import PropTypes from "prop-types";
import { styles } from "./AppInputWithIcon.styles";
/**
 * @function InputWithIcon takes a props and returns jsx element
 * @param {object} props
 * @returns {JSX.Element}
 */
const InputWithIcon = ({
  title,
  showTitle = true,
  isRequired = true,
  txtStyle,
  styleView,
  styleInput,
  icon,
  styleIcon,
  isError = false,
  showSeperator = false,
  ...props
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: assets.fontFamily.medium,
            fontSize: wp(3.8),
            marginTop: hp(2),
            ...txtStyle,
          }}
        >
          {title}
          {isRequired && <Text style={{ color: "red" }}>*</Text>}
        </Text>
      )}
      {showSeperator && (
        <View
          style={{
            width: wp(6),
            height: wp(1),
            marginTop: wp(1),
            borderRadius: wp(1),
            backgroundColor: assets.theme,
          }}
        />
      )}
      <View
        style={[
          styles.inputView,
          styleView,
          isError && { borderColor: assets.errorData },
        ]}
      >
        <Image
          resizeMode="contain"
          source={icon}
          style={[styles.styleImg1, styleIcon]}
        />
        <TextInput style={[styles.inputView1, styleInput]} {...props} />
      </View>
    </View>
  );
};
InputWithIcon.propTypes = {
  title: PropTypes.string,
  showTitle: PropTypes.bool,
  isRequired: PropTypes.bool,
  txtStyle: PropTypes.object,
  styleView: PropTypes.object,
  styleInput: PropTypes.object,
  icon: PropTypes.string,
  styleIcon: PropTypes.object,
  prop: PropTypes.any,
};
export default InputWithIcon;
