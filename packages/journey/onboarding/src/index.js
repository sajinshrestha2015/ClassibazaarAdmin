import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import AppIntroSlider from "react-native-app-intro-slider";
import * as assets from "@classibazaarnepal-one/assets";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { requestNotificationPermission } from "@classibazaarnepal-one/helperfunctons";
import { handleNotification } from "@classibazaarnepal-one/push-notification";
const swiperData = [
  {
    image: assets.allImage.wiz1,
    title: "Online Marketplace",
    subTitle: "Do you want a marketplace online?",
    description:
      "Discover, buy, and sell products easily with us, which offers features such as intuitive search, and secure transactions.",
  },
  {
    image: assets.allImage.wiz2,
    title: "Jobs",
    subTitle: "Are you looking for a job?",
    description:
      "Find your dream job or hire the right candidate with our jobs feature",
  },
  {
    image: assets.allImage.wiz3,
    title: "Real Estate",
    subTitle: "Ever considered to own a property?",
    description:
      "Find your dream home or sell your property with ease using our real estate feature",
  },
];
const Onboarding = ({ navigation, ...props }) => {
  const getToken = async () => {
    let token = await AsyncStorage.getItem("token");
    if (token !== null) {
      navigation.navigate("Dashboard");
    }
  };
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      login: state.login,
    };
  });
  useEffect(() => {
    handleNotification(props, actions, store, navigation);
    getToken();
    requestNotificationPermission();
  }, []);
  return (
    <View style={assets.globalStyle.globalBg}>
      <Image
        resizeMode="contain"
        source={assets.allImage.appLogo}
        style={styles.styleLogo}
      />

      <View style={styles.swiperStyle}>
        <AppIntroSlider
          showSkipButton={true}
          data={swiperData}
          activeDotStyle={styles.styleActiveDot}
          dotStyle={styles.styleDot}
          // onDone={() => navigation.navigate("Welcome")}
          renderSkipButton={() => {
            return (
              <View testID="onboarding-skip-btn">
                <Text style={styles.swiperTxt}>Skip</Text>
              </View>
            );
          }}
          renderNextButton={() => {
            return (
              <View testID="onboarding-next-btn" style={styles.styleNxtBtn}>
                <Text
                  style={{
                    fontFamily: assets.fontFamily.medium,
                    color: "white",
                    fontSize: 14,
                    marginRight: wp(2),
                  }}
                >
                  Next
                </Text>
                <Image source={assets.allImage.right} style={styles.btnImg} />
              </View>
            );
          }}
          renderDoneButton={() => {
            return (
              <TouchableOpacity
                testID="onboarding-done-btn"
                onPress={() => navigation.navigate("Welcome")}
                style={styles.styleNxtBtn}
              >
                <Text style={styles.btnTxt}>GET STARTED</Text>
              </TouchableOpacity>
            );
          }}
          renderItem={({ item, index }) => (
            <View style={styles.styleSwiper}>
              <Image
                //resizeMode="contain"
                style={styles.swiperImg}
                source={item.image}
              />
              <Text style={styles.titleTxt}>{item.title}</Text>
              <Text style={styles.subTxt}>{item.subTitle}</Text>
              <Text style={styles.desTxt}>{item.description}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Onboarding;

const styles = StyleSheet.create({
  swiperStyle: {
    flex: 1,
    paddingBottom: hp(8),
  },
  styleActiveDot: {
    backgroundColor: assets.theme,
    ...assets.globalStyle.circlePanelAtWidth(wp(4)),
  },
  styleDot: {
    ...assets.globalStyle.circlePanelAtWidth(wp(3)),
    borderColor: assets.theme,
    borderWidth: 1.5,
  },
  styleSwiper: {
    paddingHorizontal: wp(4),
    alignItems: "center",
  },
  swiperImg: { height: wp(90), width: wp(90), marginTop: hp(-5) },
  styleLogo: {
    height: wp(40),
    width: wp(50),
    alignSelf: "center",
  },

  swiperTxt: {
    fontFamily: assets.fontFamily.regular,
    color: assets.neutral,
    marginTop: hp(8),
    fontSize: 16,
  },
  styleBtn: {
    height: wp(12),
    width: wp(88),
    borderRadius: wp(3),
    paddingHorizontal: wp(4),
    zIndex: 10,
    backgroundColor: assets.btnColor,
    alignSelf: "center",
    ...assets.globalStyle.itemInCenter,
  },
  btnTxt: {
    fontFamily: assets.fontFamily.medium,
    color: "white",
    marginRight: wp(2),
    fontSize: 14,
  },
  btnImg: { tintColor: "white", ...assets.globalStyle.imageSize(wp(6)) },
  styleNxtBtn: {
    height: wp(12),
    //   width: wp(13),
    borderRadius: wp(3),
    marginTop: hp(6),
    backgroundColor: assets.theme,
    ...assets.globalStyle.itemInRow,
    paddingHorizontal: wp(5),
  },
  titleTxt: {
    fontFamily: assets.fontFamily.bold,
    marginTop: hp(1),
    fontSize: 28,
    color: assets.theme,
  },
  desTxt: {
    fontFamily: assets.fontFamily.regular,
    textAlign: "center",
    marginTop: hp(2),
    fontSize: 16,
  },
  subTxt: {
    fontFamily: assets.fontFamily.bold,
    marginTop: hp(1),
    fontSize: 16,
  },
});
