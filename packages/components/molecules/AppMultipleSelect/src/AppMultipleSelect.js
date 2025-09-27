import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import * as assets from "@classibazaarnepal-one/assets";
import SelectItems from "@classibazaarnepal-one/appselectitems";
import PropTypes from "prop-types";
/**
 * @function AppMultipleSelect recieves props and returns jsx element
 * @param {object} props
 * @returns {JSX.Element}
 */
const AppMultipleSelect = ({ data = [], onSelect }) => {
  const [selectItems, setSelectItems] = useState();
  return (
    <View style={assets.globalStyle.rowWrap}>
      {data.map((item, index) => (
        <View key={index} style={{}}>
          <SelectItems item={item} onSelect={(item) => setSelectItems(item)} />
        </View>
      ))}
    </View>
  );
};
AppMultipleSelect.propTypes = {
  data: PropTypes.array,
  onSelect: PropTypes.func,
};
export default AppMultipleSelect;
