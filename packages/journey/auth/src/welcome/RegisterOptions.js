import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState, useRef } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
const RegisterOption = ({ onPress, icon, txt, viewStyle }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.styleG, { ...viewStyle }]}
    >
      <View style={assets.globalStyle.itemInRow}>
        <Image
          resizeMode="contain"
          source={icon}
          style={assets.globalStyle.imageSize(wp(5))}
        />
        <Text style={styles.txtG}>{txt}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default RegisterOption;

const styles = StyleSheet.create({
  styleG: {
    ...assets.globalStyle.txtInputStyle,
    ...assets.globalStyle.itemInCenter,
    marginTop: hp(2),
  },
  txtG: { marginLeft: wp(4), ...assets.globalTxt.regularFont(wp(3.4)) },
});
