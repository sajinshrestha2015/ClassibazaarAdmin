import React, { useState } from "react";
import { View, Image, ActivityIndicator } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
/**
 * @function AppImageWithLoading receives props and returns jsx elements
 * @param {object} props
 * @returns {JSX.Element}
 */ 
const AppImageWithLoading = (props) => {
  const [isLoading, setLoading] = useState(true);
  return (
    <View style={assets.globalStyle.itemInCenter}>
      <Image
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        {...props}
      />
      {isLoading && (
        <View
          style={{
            left: 0,
            right: 0,
            alignItems: "center",
            zIndex: 999999,
            position: "absolute",
          }}
        >
          <ActivityIndicator
            size="small"
            color={props.color ? "#fff" : assets.theme}
          ></ActivityIndicator>
        </View>
      )}
    </View>
  );
};
AppImageWithLoading.propTypes = {
  props: PropTypes.any,
};
export default AppImageWithLoading;
