import { StyleSheet, Text, View, TextInput, Image } from "react-native";
import React from "react";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import PropTypes from "prop-types";
import { Tick } from "../assets";
/**
 * @function InputWithVerify receives props and returns jsx element
 * @param {object} props
 * @returns {JSX.Element}
 */
const InputWithVerify = ({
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
  showVerify = true,
  styleView,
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
        style={{
          height: hp(6),
          flex: 1,
          borderWidth: 1,
          borderRadius: wp(2),
          borderColor: assets.borderColor,
          paddingLeft: wp(4),
          paddingRight: wp(4),
          marginTop: hp(1),
          ...assets.globalStyle.spaceRowItem,
          ...styleView,
        }}
      >
        <TextInput
          multiline={false}
          editable={isEditable}
          secureTextEntry={isSecure}
          keyboardType={type}
          placeholderTextColor={placeholderColor}
          placeholder={placeholder}
          style={{
            fontFamily: assets.fontFamily.regular,
            fontSize: wp(3.4),
            flex: 1,
            ...inputStyle,
          }}
          {...props}
        />
        {showVerify && (
          <Image
            resizeMode="contain"
            source={assets.allImage.tickCircle}
            style={{
              ...assets.globalStyle.imageSize(wp(5.5)),
            }}
          />
        )}
      </View>
    </View>
  );
};
InputWithVerify.propTypes = {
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
  prop: PropTypes.any,
};
export default InputWithVerify;
