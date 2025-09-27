import React from "react";
import {
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  ImageBackground,
} from "react-native";
import DeviceInfo from "react-native-device-info";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
const hasNotch = DeviceInfo.hasNotch();
const isAndroid = Platform.OS == "android";
const CustomTabBar = ({ state, navigation }) => {
  let routesArr = state.routeNames;
  let currentIndex = state.index;

  const showTabItem = (icon, icon1, label, index, onPress) => {
    return (
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        style={{
          justifyContent: "center",
          alignItems: "center",
          //marginLeft: index === 3 ? wp(4) : 0,
        }}
      >
        <Image
          resizeMode="contain"
          style={{
            ...assets.globalStyle.imageSize(wp(5)),
            tintColor: index === currentIndex ? assets.theme : assets.neutral,
          }}
          source={index === currentIndex ? icon : icon1}
        />
        <Text
          style={{
            color: index === currentIndex ? assets.theme : assets.neutral,
            fontFamily: assets.fontFamily.medium,
            fontSize: wp(3.2),
            marginTop: hp(0.5),
          }}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.tabContainer}>
      <ImageBackground
        source={assets.allImage.curve}
        style={{ width: wp(100), height: hp(10), justifyContent: "center" }}
      >
        <View style={styles.container}>
          {routesArr.map((item, index) => (
            <View key={index}>
              {showTabItem(
                index === 0
                  ? assets.allImage.Home
                  : index === 1
                  ? assets.allImage.ads
                  : index === 3
                  ? assets.allImage.heart
                  : index === 4
                  ? assets.allImage.inbox
                  : null,
                index === 0
                  ? assets.allImage.Home1
                  : index === 1
                  ? assets.allImage.ads1
                  : index === 3
                  ? assets.allImage.heart1
                  : index === 4
                  ? assets.allImage.inbox1
                  : null,
                index === 0
                  ? "Home"
                  : index === 1
                  ? "My Ads"
                  : index === 2
                  ? ""
                  : index === 3
                  ? "Favourite"
                  : "Inbox",

                index,
                () => {
                  navigation.navigate(item);
                }
              )}
            </View>
          ))}
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate("AdForm")}
          activeOpacity={0.7}
          style={[
            styles.middleTabContainer,
            isAndroid
              ? { top: hasNotch ? -wp(4.5) : -wp(4) }
              : { top: hasNotch ? -wp(5) : -wp(4.5) },
          ]}
        >
          <Image
            resizeMode="contain"
            style={{ height: wp(7), width: wp(7), tintColor: "white" }}
            source={assets.allImage.umbrella}
          />
          <Text
            style={{
              color: assets.white,
              fontSize: Platform.OS == "android" ? wp(2) : wp(3),
            }}
          >
            Ad Post
          </Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    // padding: 0,
    // margin: 0,
    position: "absolute",
    bottom: -hp(1),
  },
  middleTabContainer: {
    backgroundColor: assets.theme,
    height: hasNotch ? wp(17) : wp(14),
    width: hasNotch ? wp(17) : wp(14),
    borderRadius: wp(50),
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    alignSelf: "center",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: wp(4),
  },
});

export default CustomTabBar;
