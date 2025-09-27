import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
/**
 * @function CustomButton Generic component that receives props
 * @param {object} props
 * @returns {JSX.Element}
 */
const CustomButton = ({
  text,
  styleBtn,
  btnTxt,
  isRectangle = true,
  children,
  isLoading,
  onPress,
  disabled,
  opacity = 0.7,
  isSecondary = false,
  ...props
}) => {
  const rectangleStyle = isRectangle
    ? {
        height: hp(6.5),
        borderRadius: wp(3),
        backgroundColor: isSecondary
          ? assets.secondaryBtnColor
          : assets.btnColor,
        ...assets.globalStyle.itemInCenter,
        width: wp(92),
        alignSelf: "center",
      }
    : {};

  return (
    <TouchableOpacity
      //hitSlop={{top: 15, left: 15, right: 15}}
      disabled={disabled || isLoading}
      activeOpacity={opacity}
      onPress={onPress}
      style={{
        ...rectangleStyle,
        ...styleBtn,
      }}
      {...props}
    >
      {text ? (
        <View>
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text
              style={{
                color: "white",
                fontFamily: assets.fontFamily.medium,
                fontSize: wp(3.4),
                ...btnTxt,
              }}
            >
              {text}
            </Text>
          )}
        </View>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
};
CustomButton.propTypes = {
  text: PropTypes.string,
  styleBtn: PropTypes.object,
  btnTxt: PropTypes.object,
  isRectangle: PropTypes.bool,
  children: PropTypes.any,
  isLoading: PropTypes.bool,
  onPress: PropTypes.func,
  disabled: PropTypes.bool,
  opacity: PropTypes.number,
  isSecondary: PropTypes.bool,
};
export default CustomButton;
