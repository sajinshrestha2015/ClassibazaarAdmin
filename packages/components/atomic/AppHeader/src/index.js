import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import style from "./style";
import * as assets from "@classibazaarnepal-one/assets";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
export default function AppHeader({
  overrideContainer = {},
  onBackPress = false,
  onMenuPress = () => {},
  onNotificationPress = false,
  onVerticalMenuPress = false,
  onCalendarPress = false,
  onSearchPress = false,
  title = "Login",
}) {
  return (
    <View style={[style.container, overrideContainer]}>
      <View style={[style.innerContainer]}>
        <View style={[style.innerContainer, { flex: 1 }]}>
          {onBackPress ? (
            <TouchableOpacity
              onPress={onBackPress}
              style={{ paddingRight: wp(3) }}
            >
              {/* <assets.outline.arrow_left width={wp(4)} height={wp(4)} /> */}
            </TouchableOpacity>
          ) : (
            onMenuPress && (
              <TouchableOpacity
                onPress={onMenuPress}
                style={{ paddingRight: wp(3) }}
              >
                {/* <assets.outline.menu width={wp(4)} height={wp(4)} /> */}
              </TouchableOpacity>
            )
          )}

          <Text style={{ fontSize: wp(4.5) }}>{title}</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {onSearchPress && (
            <TouchableOpacity
              onPress={onSearchPress}
              style={{ paddingLeft: wp(3) }}
            >
              {/* <assets.outline.search width={wp(4)} height={wp(4)} /> */}
            </TouchableOpacity>
          )}
          {onCalendarPress && (
            <TouchableOpacity
              onPress={onCalendarPress}
              style={{ paddingLeft: wp(3) }}
            >
              {/* <assets.outline.calendar width={wp(4)} height={wp(4)} /> */}
            </TouchableOpacity>
          )}
          {onNotificationPress && (
            <TouchableOpacity
              onPress={onNotificationPress}
              style={{ paddingLeft: wp(3) }}
            >
              {/* <assets.outline.bell width={wp(4)} height={wp(4)} /> */}
            </TouchableOpacity>
          )}

          {onVerticalMenuPress && (
            <TouchableOpacity
              onPress={onVerticalMenuPress}
              style={{ paddingLeft: wp(3) }}
            >
              {/* <assets.outline.dots_vertical width={wp(4)} height={wp(4)} /> */}
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}
