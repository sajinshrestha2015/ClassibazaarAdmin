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
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";

const CircleWithIcon = ({
  icon = assets.allImage.heart,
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
        padding: hp(2),
        ...styleView,
      }}
    >
      {loading ? (
        <ActivityIndicator size="small" />
      ) : (
        <Image
          resizeMode="contain"
          source={icon}
          style={{ ...assets.globalStyle.imageSize(wp(5.5)), ...styleIcon }}
        />
      )}
    </TouchableOpacity>
  );
};

export default CircleWithIcon;

const styles = StyleSheet.create({});
