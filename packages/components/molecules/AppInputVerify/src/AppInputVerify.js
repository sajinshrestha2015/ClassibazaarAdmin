import { StyleSheet, Text, View, TextInput } from "react-native";
import React from "react";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import CircleWithIcon from "@classibazaarnepal-one/circlewithicon";
import { Tick } from "../assets";
import { styles } from "./AppInputVerify.style";
import PropTypes from "prop-types";
/**
 *@function InputVerify a component that receives props
 * @param {object} props
 * @returns {JSX.Element}
 */
const InputVerify = ({
  title,
  type = "default",
  isSecure = false,
  showTitle = true,
  isEditable,
  placeholderColor = assets.neutral,
  placeholder,
  isRequired = false,
  txtStyle,
  inputStyle,
  styleView,
  icon = Tick,
  tickStyles,
  isError = false,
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
      <View
        style={{
          ...assets.globalStyle.spaceRowItem,
          ...assets.globalStyle.txtInputStyle,
          marginTop: hp(1),
          ...styleView,
        }}
      >
        <TextInput
          multiline={true}
          editable={isEditable}
          secureTextEntry={isSecure}
          keyboardType={type}
          placeholderTextColor={placeholderColor}
          placeholder={placeholder}
          style={{
            ...assets.globalTxt.regularFont(wp(3.4)),
            width: wp(68),
            ...inputStyle,
          }}
          {...props}
        />

        <CircleWithIcon
          icon={icon}
          styleView={{ ...styles.tickView, ...tickStyles }}
          styleIcon={styles.styleTick}
        />
      </View>
    </View>
  );
};
InputVerify.propTypes = {
  title: PropTypes.string,
  type: PropTypes.string,
  isSecure: PropTypes.bool,
  showTitle: PropTypes.bool,
  isEditable: PropTypes.bool,
  placeholderColor: PropTypes.string,
  placeholder: PropTypes.string,
  isRequired: PropTypes.bool,
  txtStyle: PropTypes.object,
  inputStyle: PropTypes.object,
  styleView: PropTypes.object,
  prop: PropTypes.any,
};
export default InputVerify;
