import { StyleSheet, Text, View, TextInput, Image } from "react-native";
import React, { useState } from "react";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import PropTypes from "prop-types";
import { styles } from "./AppInputWith2Icon.styles";
/**
 * @function InputWith2Icon takes a props and returns jsx element
 * @param {object} props
 * @returns {JSX.Element}
 */
const InputWith2Icon = ({
  title,
  showTitle = true,
  isRequired = true,
  txtStyle,
  styleView,
  styleInput,
  icon,
  isError = false,
  icon1,
  styleIcon,
  showIcon = true,
  showIcon1 = true,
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
            color: "black",
            ...txtStyle,
          }}
        >
          {title}
          {isRequired && <Text style={{ color: "red" }}>*</Text>}
        </Text>
      )}

      <View
        style={[
          styles.inputView,
          isError && { borderColor: assets.red },
          styleView,
        ]}
      >
        <TextInput style={[styles.inputView1, styleInput]} {...props} />
        {showIcon && (
          <Image
            resizeMode="contain"
            source={icon}
            style={[styles.styleImg1, styleIcon]}
          />
        )}
        {showIcon1 && (
          <Image
            resizeMode="contain"
            source={icon1}
            style={[styles.styleImg1, styleIcon]}
          />
        )}
      </View>
    </View>
  );
};
InputWith2Icon.propTypes = {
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
export default InputWith2Icon;
