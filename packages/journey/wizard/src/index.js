import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { appStyles } from "@classibazaarnepal-one/assets";
import * as myAssets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen/src";
import AppIntroSlider from "react-native-app-intro-slider";
import * as assets from "../assets";
import pom from "../pom";
const swiperData = [
  {
    image: assets.wiz1,
    title: "Register",
    description: "Register you account for free and get coins on every refer.",
  },
  {
    image: assets.wiz2,
    title: "Ads Post",
    description:
      "Post ads for buying and selling all kinds of product  for free",
  },
  {
    image: assets.wiz3,
    title: "My Ads",
    description: "List of your ads  where you can  upgrade your ads.",
  },
];
const styles = StyleSheet.create({
  styleSwiper: {
    ...appStyles.itemInCenter,
    paddingHorizontal: wp(4),
  },
  styleSwiper1: {
    width: wp(85),
    // marginTop: hp(3),
    height: hp(6),
    backgroundColor: myAssets.primaryColor,
    alignSelf: "center",
    position: "absolute",
    bottom: 0,
  },
  swiperImg: { height: hp(28), width: wp(100), marginTop: hp(15) },
  styleActiveDot: {
    backgroundColor: myAssets.primaryColor,
    height: wp(2),
    width: wp(7),
    borderRadius: wp(2.5),
  },
  styleDot: {
    height: wp(2.5),
    width: wp(2.5),
    borderRadius: wp(2.5),
    backgroundColor: myAssets.neutralColor,
  },
  container1: {
    ...appStyles.itemInRow,
    alignSelf: "flex-end",
    marginTop: hp(3),
  },
  container1: {
    ...appStyles.itemInRow,
    alignSelf: "flex-end",
    marginTop: hp(3),
  },
});
export default function Wizard({ navigation, ...props }) {
  return (
    <View style={appStyles.globalBackground}>
      <View style={{ flex: 1 }}>
        <AppIntroSlider
          showPrevButton
          data={swiperData}
          activeDotStyle={styles.styleActiveDot}
          dotStyle={styles.styleDot}
          showNextButton
          onDone={() => navigation.navigate("Login")}
          renderSkipButton={() => {
            return (
              <View testID="wizard-skip-btn">
                <Text>Skip</Text>
              </View>
            );
          }}
          renderDoneButton={() => {
            return (
              <View testID="wizard-done-btn" style={{}}>
                <Text style={{ fontSize: wp(4) }}>Next</Text>
              </View>
            );
          }}
          renderNextButton={() => {
            return (
              <View testID="wizard-next-btn" style={{}}>
                <Text style={{ fontSize: wp(4) }}>Next</Text>
              </View>
            );
          }}
          renderPrevButton={() => {
            return (
              <View testID="wizard-prev-btn" style={{}}>
                <Text style={{ fontSize: wp(4) }}>Back</Text>
              </View>
            );
          }}
          renderItem={({ item, index }) => (
            <View style={styles.styleSwiper}>
              <TouchableOpacity
                testID="wizard-skip-btn"
                onPress={() => navigation.navigate("Login")}
                style={styles.container1}
              >
                <Text
                  style={{
                    marginRight: wp(0.5),
                  }}
                >
                  Skip
                </Text>
              </TouchableOpacity>
              <Image
                resizeMode="contain"
                style={styles.swiperImg}
                source={item.image}
              />
              <Text
                style={{
                  marginTop: hp(3),
                  fontSize: wp(6.5),
                }}
              >
                {item.title}
              </Text>
              <Text
                style={{
                  textAlign: "center",
                  marginTop: hp(2),
                }}
              >
                {item.description}
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}

export { pom };
