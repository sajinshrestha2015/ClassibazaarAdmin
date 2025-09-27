import { Text, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import { Tick } from "../assets";
import { styles } from "./AppSelectItems.styles";
/**
 * @function AppSelectItems take props and returns jsx elements
 * @param {object} props
 * @returns {JSX.Element}
 */
const AppSelectItems = ({ item, onSelect }) => {
  const [selectItems, setSelectItems] = useState();

  return (
    <TouchableOpacity
      onPress={() => {
        setSelectItems(!selectItems);
        onSelect(!selectItems);
      }}
      style={{
        ...styles.selectView,
        backgroundColor: selectItems ? "black" : assets.inputBg,
      }}
    >
      {selectItems && (
        <Image resizeMode="contain" source={Tick} style={styles.tickIcon} />
      )}
      <Text
        style={{
          fontFamily: assets.fontFamily.regular,
          fontSize: 14,
          color: selectItems ? "white" : "black",
        }}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );
};
AppSelectItems.propTypes = { item: PropTypes.object, onSelect: PropTypes.func };
export default AppSelectItems;
