import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import { styles } from "./AppHeaderTop.styles";
import { Back } from "../assets";
import PropTypes from "prop-types";
/**
 * @function HeaderTop receives props
 * @param {object} props
 * @returns
 */

const HeaderTop = ({
  leftImg = Back,
  onpressBack = false,
  title,
  rightImg,
  onpressRight,
  showRightImg = false,
  style,
  showRightTxt = false,
  rightTxt = "Cancel",
  onpressRightTxt,
  styleRightTxt,
}) => {
  return (
    <View
      style={{
        ...styles.container,
        ...style,
      }}
    >
      <View style={assets.globalStyle.itemInRow}>
        {onpressBack && (
          <TouchableOpacity onPress={onpressBack}>
            <Image
              style={assets.globalStyle.imageSize(wp(6))}
              source={leftImg}
            />
          </TouchableOpacity>
        )}
        <Text style={styles.styleTxt} numberOfLines={1}>
          {title}
        </Text>
      </View>
      <View>
        {showRightTxt ? (
          <TouchableOpacity onPress={onpressRightTxt}>
            <Text
              style={{
                color: assets.touchableTxt,
                fontFamily: assets.fontFamily.regular,
                fontSize: wp(3.4),
                ...styleRightTxt,
              }}
            >
              {rightTxt}
            </Text>
          </TouchableOpacity>
        ) : (
          <View>
            {showRightImg && (
              <TouchableOpacity onPress={onpressRight}>
                <Image
                  style={[
                    assets.globalStyle.imageSize(),
                    { tintColor: "black" },
                  ]}
                  source={rightImg}
                />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

HeaderTop.propTypes = {
  leftImg: PropTypes.any,
  onpressBack: PropTypes.func,
  title: PropTypes.string,
  rightImg: PropTypes.string,
  onpressRight: PropTypes.func,
  showRightImg: PropTypes.string,
  style: PropTypes.object,
  showRightTxt: PropTypes.bool,
  rightTxt: PropTypes.string,
  onpressRightTxt: PropTypes.func,
  styleRightTxt: PropTypes.object,
};

export default HeaderTop;
