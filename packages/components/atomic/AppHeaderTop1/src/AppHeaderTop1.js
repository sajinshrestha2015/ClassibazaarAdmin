import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import { styles } from "./AppHeaderTop1.styles";
import { Applogo, Back, Menu, Ring } from "../assets";
import { isEmpty, truncate } from "lodash";
import { useSelector } from "react-redux";

/**
 * @function HeaderTop1 its a header that takes some props
 * @param {object} param0
 * @returns {JSX.Element}
 */
const HeaderTop1 = ({
  onPressLeft,
  leftIcon = Menu,
  styleView,
  rightIcon = Ring,
  onpressRight,
  isImg = false,
  isFlag = true,
  title,
  showRightTxt = false,
  rightTxt,
  onpressRightTxt,
  styleLeftIcon,
  title1,
  styleTitle1,
  styleTitleTxt,
  name,
}) => {
  const store = useSelector((state) => {
    return { notification: state?.auth?.notifications, auth: state.auth };
  });
  const notification = store?.notification;

  return (
    <View
      style={{
        width: wp(100),
        paddingHorizontal: wp(4),
        ...assets.globalStyle.spaceRowItem,
        borderColor: assets.borderColor,
        paddingTop: hp(2),
        paddingBottom: hp(1),
        ...styleView,
      }}
    >
      {name ? (
        <TouchableOpacity
          onPress={onPressLeft}
          style={[
            assets.globalStyle.itemInCenter,
            {
              width: hp(5),
              height: hp(5),
              borderWidth: 1,
              borderColor: assets.neutralGrey,
              borderRadius: 100,
              backgroundColor: assets.white,
            },
          ]}
        >
          <Text
            style={{ fontWeight: "bold", color: assets.theme, fontSize: hp(2) }}
          >
            {name}
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={onPressLeft}>
          <Image
            resizeMode="contain"
            source={assets.allImage.left}
            style={{ height: hp(5), width: wp(7) }}
          />
        </TouchableOpacity>
      )}
      <View>
        {isImg ? (
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <Image
              resizeMode="contain"
              source={Applogo}
              style={{ height: hp(6), width: wp(35) }}
            />
            {!isEmpty(store.auth.selectedLocation?.address) && (
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={assets.allImage.location}
                  style={{
                    height: wp(4),
                    width: wp(4),
                    tintColor: assets.theme,
                  }}
                />
                <Text style={{ marginLeft: wp(1) }}>
                  {truncate(store.auth.selectedLocation?.address, {
                    length: 30,
                  })}
                </Text>
              </View>
            )}
          </View>
        ) : (
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <Text
              style={{
                ...assets.globalTxt.boldFont(wp(5)),
                color: "#000",
                ...styleTitleTxt,
              }}
            >
              {title}
              <Text style={{ color: assets.theme, ...styleTitle1 }}>
                {" "}
                {title1}
              </Text>
            </Text>
            {!isEmpty(store.auth.selectedLocation?.address) && (
              <View style={{ flexDirection: "row" }}>
                <Image
                  source={assets.allImage.location}
                  style={{
                    height: wp(4),
                    width: wp(4),
                    tintColor: assets.theme,
                  }}
                />
                <Text style={{ marginLeft: wp(1) }}>
                  {truncate(store.auth.selectedLocation?.address, {
                    length: 30,
                  })}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>

      <View>
        {showRightTxt ? (
          <TouchableOpacity onPress={onpressRightTxt}>
            <Text
              style={{
                color: assets.touchableTxt,
                fontFamily: assets.allFont.regular,
                fontSize: wp(3.4),
              }}
            >
              {rightTxt}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={onpressRight}>
            <Image
              source={rightIcon}
              style={assets.globalStyle.imageSize(wp(6))}
            />
            {isFlag && notification?.no_of_unseen > 0 && (
              <View style={styles.styleBell1}>
                <Text style={styles.bellTxt}>
                  {notification?.no_of_unseen > 9
                    ? "9+"
                    : notification?.no_of_unseen}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
HeaderTop1.propTypes = {
  onPressLeft: PropTypes.func,
  leftIcon: PropTypes.object,
  styleView: PropTypes.object,
  rightIcon: PropTypes.string,
  onpressRight: PropTypes.func,
  isImg: PropTypes.bool,
  isFlag: PropTypes.bool,
  title: PropTypes.string,
  showRightTxt: PropTypes.bool,
  rightTxt: PropTypes.string,
  onpressRightTxt: PropTypes.func,
  styleLeftIcon: PropTypes.object,
  title1: PropTypes.string,
  styleTitle1: PropTypes.object,
  styleTitleTxt: PropTypes.object,
  onPressLogo: PropTypes.func,
};
export default HeaderTop1;
