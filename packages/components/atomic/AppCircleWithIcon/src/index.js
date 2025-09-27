import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { wp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
/**
 * @function CircleWithIcon recieves props and return jsx elements
 * @param {object} props
 * @returns {JSX.Element}
 */
const CircleWithIcon = ({
  icon,
  styleView,
  styleIcon,
  onPress,
  loading = false,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={{
        ...assets.globalStyle.circlePanelAtWidth(wp(11)),
        backgroundColor: assets.bgColor,
        ...assets.globalStyle.itemInCenter,
        borderColor: assets.borderColor,
        ...styleView,
      }}
    >
      {loading ? (
        <ActivityIndicator size={"small"} />
      ) : (
        <Image
          resizeMode="contain"
          source={icon}
          style={[assets.globalStyle.imageSize(wp(5.5)), styleIcon]}
        />
      )}
    </TouchableOpacity>
  );
};
CircleWithIcon.propTypes = {
  icon: PropTypes.string,
  styleView: PropTypes.object,
  styleIcon: PropTypes.object,
  onPress: PropTypes.func,
};
export default CircleWithIcon;

const styles = StyleSheet.create({});
