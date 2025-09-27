import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import React, { useState } from "react";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import { styles } from "./AppViewWithIcon.styles";
import { globalStyle, neutralTxt } from "@classibazaarnepal-one/assets";
/**
 * @function AppViewWithIcon recieves props and returns jsx elements
 * @param {object} props
 * @returns {JSX.Element}
 */

const AppViewWithIcon = ({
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
  isLeft = false,
  showLine = false,
  txt1 = "optional",
  showTxt1 = false,
  styleLine,
  lineColor = assets.green,
  showImg = true,
  isError = false,
  ...props
}) => {
  return (
    <View {...props}>
      {showTitle && (
        <View style={{ ...globalStyle.itemInRow }}>
          <View>
            <Text
              style={{
                fontFamily: assets.fontFamily.medium,
                fontSize: wp(3.8),
                marginTop: hp(2),
                color: "black",
                textTransform: "capitalize",
                ...titleTxt,
              }}
            >
              {title}
              {isRequired && <Text style={{ color: "red" }}>*</Text>}
            </Text>
            {showLine && (
              <View
                style={{
                  width: wp(6),
                  height: wp(1),
                  backgroundColor: lineColor,
                  borderRadius: wp(1),
                  marginTop: hp(0.5),
                  marginBottom: hp(1),
                  ...styleLine,
                }}
              />
            )}
          </View>

          {showTxt1 && (
            <Text
              style={{
                color: "#98A1B0",
                fontSize: hp(1.7),
                paddingLeft: wp(1),
                marginTop: hp(2),
              }}
            >
              {txt1}
            </Text>
          )}
        </View>
      )}
      {isLeft ? (
        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.inputView,
            { ...styleView },
            isError && { borderColor: assets.errorData },
          ]}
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
              ...styleTxt,
            }}
            numberOfLines={1}
          >
            {txt}
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.inputView,
            { color: assets.neutralTxt, ...styleView },
            isError && { borderColor: assets.errorData },
          ]}
        >
          <Text
            style={{
              ...assets.globalTxt.regularFont(wp(3.5)),
              color: assets.neutral,
              // width: wp(75),
              ...styleTxt,
            }}
            numberOfLines={1}
          >
            {txt}
          </Text>
          {showImg && (
            <Image
              resizeMode="contain"
              source={icon}
              style={[styles.styleImg1, { ...styleIcon }]}
            />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};
AppViewWithIcon.propTypes = {
  title: PropTypes.string,
  showTitle: PropTypes.bool,
  isRequired: PropTypes.bool,
  txt: PropTypes.string,
  titleTxt: PropTypes.string,
  styleView: PropTypes.object,
  styleTxt: PropTypes.object,
  icon: PropTypes.any,
  onPress: PropTypes.func,
  styleIcon: PropTypes.object,
  isLeft: PropTypes.bool,
};
export default AppViewWithIcon;
