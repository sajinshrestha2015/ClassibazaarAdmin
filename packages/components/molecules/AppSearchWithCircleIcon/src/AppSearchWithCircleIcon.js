import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import React, { useState } from "react";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import CircleWithIcon from "@classibazaarnepal-one/circlewithicon";
import { Filter, Search, Sort } from "../assets";

/**
 * @function AppSearchWithCircleIcon Generic AppSearchWithCircleIcon design to receive props
 * @param {Object} props
 * @returns {JSX.Element}
 */

const AppSearchWithCircleIcon = ({
  txt,
  onPressSearch,
  onPressFilter,
  onPressSort,
  sideIcon = Sort,
  styleCircleView,
}) => {
  return (
    <View style={styles.styleHeader}>
      <View style={assets.globalStyle.spaceRowItem}>
        <View style={styles.styleHeader1}>
          <TouchableOpacity
            onPress={onPressSearch}
            style={assets.globalStyle.itemInRow}
          >
            <View>
              <Image
                resizeMode="contain"
                source={Search}
                style={assets.globalStyle.imageSize(wp(5))}
              />
            </View>
            <View>
              <Text style={styles.styleTxtInput}>{txt}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={onPressFilter}>
            <Image
              resizeMode="contain"
              source={Filter}
              style={assets.globalStyle.imageSize(wp(5))}
            />
          </TouchableOpacity>
        </View>

        <CircleWithIcon
          onPress={onPressSort}
          icon={sideIcon}
          styleView={styleCircleView}
        />
      </View>
    </View>
  );
};
AppSearchWithCircleIcon.propTypes = {
  txt: PropTypes.string,
  onPressSearch: PropTypes.func,
  onPressFilter: PropTypes.func,
  onPressSort: PropTypes.func,
  styleCircleView: PropTypes.object,
};
export default AppSearchWithCircleIcon;

const styles = StyleSheet.create({
  styleHeader: {
    paddingHorizontal: wp(4),
    backgroundColor: "white",
    marginTop: hp(2),
  },
  styleHeader1: {
    ...assets.globalStyle.txtInputStyle,
    ...assets.globalStyle.spaceRowItem,
    backgroundColor: assets.secondaryInputBg,
    borderRadius: wp(6),
    borderWidth: 0,
    width: wp(77),
  },
  styleTxtInput: {
    marginLeft: wp(3),
    width: wp(47),
    color: assets.neutral,
  },
});
