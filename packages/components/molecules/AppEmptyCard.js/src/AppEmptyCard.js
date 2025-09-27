import { View, Image } from "react-native";
import React, { useState } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import { NoSearch } from "../assets";

/**
 * @function AppEmptyCard
 * @param {object} props
 * @returns {JSX.Element}
 */
const AppEmptyCard = () => {
  return (
    <View
      style={{
        ...assets.globalStyle.itemInCenter,
        flex: 1,
      }}
    >
      <Image source={NoSearch} style={{ height: wp(36), width: wp(45) }} />
    </View>
  );
};

export default AppEmptyCard;
