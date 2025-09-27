import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useState, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import HeaderTop1 from "@classibazaarnepal-one/appheadertop1";
import ImageWithLoading from "@classibazaarnepal-one/appimagewithloading";
import { useDispatch, useSelector } from "react-redux";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authTypes } from "@classibazaarnepal-one/auth/src";

const UserProfile = ({ navigation }) => {
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      auth: state.auth,
    };
  });
  const { profile } = store.auth;
  console.log({ profile });
  const [loading, setLoading] = useState(false);

  const getProfile = () => {
    setLoading(true);
    AllActions(actions, {
      payload: null,
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/admin/",
        method: "get",
        endPoint: "/profile",
        types: createRequestTypes("GET_PROFILE"),
        bearerToken: false,
        onSuccess: (data) => {
          actions({
            type: "UPDATE_PROFILE_success",
            payload: { profile: data.data },
          });
          setLoading(false);
        },
        onFailure: (data) => {
          setLoading(false);
        },
        contentType: CONTENT_TYPE.JSON,
      },
    });
  };

  useEffect(() => {
    getProfile();
  }, []);

  const details = ({
    icon,
    value,
    showVerification = false,
    isVerified = false,
    color = "black",
  }) => {
    return (
      <View style={assets.globalStyle.spaceMargin}>
        <View style={styles.container}>
          <View style={styles.container1}>
            <Image
              resizeMode="contain"
              source={icon}
              style={{ ...styles.styleIcon, tintColor: color }}
            />
          </View>
          <Text style={[assets.globalTxt.regularFont(wp(3.5)), { color }]}>
            {value}
          </Text>
        </View>

        {showVerification &&
          (isVerified ? (
            <View style={assets.globalStyle.itemInRow}>
              <Image
                resizeMode="contain"
                source={assets.allImage.tick}
                style={styles.tickIcon}
              />
              <Text style={styles.styleTxt1}>Verified</Text>
            </View>
          ) : (
            <View>
              <Text style={styles.styleTxt}>Verify</Text>
            </View>
          ))}
      </View>
    );
  };
  return (
    <View style={assets.globalStyle.globalBg}>
      <HeaderTop1
        onPressLeft={() => navigation.goBack(null)}
        title="Profile"
        rightIcon={assets.allImage.Edit}
        styleView={styles.styleH}
        isFlag={false}
        onpressRight={() => navigation.navigate("EditUserProfile")}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp(10) }}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={getProfile} />
        }
      >
        <View style={styles.topView}>
          {/* <ImageWithLoading
            source={
              profile?.image
                ? { uri: profile?.image }
                : assets.allImage.umbCircle
            }
            resizeMode="contain"
            style={assets.globalStyle.circlePanelAtWidth(wp(25))}
          /> */}
          <View
            style={[
              assets.globalStyle.itemInCenter,
              {
                width: hp(12),
                height: hp(12),
                borderWidth: 1,
                borderColor: assets.neutralGrey,
                borderRadius: 100,
                backgroundColor: assets.fadedGreen,
              },
            ]}
          >
            <Text
              style={{
                fontWeight: "bold",
                color: assets.theme,
                fontSize: hp(4),
              }}
            >
              {profile?.first_name?.[0]}
            </Text>
          </View>
          <Text style={styles.nameTxt}>
            {profile?.first_name} {profile?.last_name}
          </Text>
        </View>

        <View>
          {details({
            icon: assets.allImage.mail1,
            value: profile?.email,
            // showVerification: true,
            // isVerified: true,
          })}
          {profile?.user_mobile !== "" &&
            profile?.user_mobile &&
            details({
              icon: assets.allImage.Call,
              value: profile?.user_mobile,
              showVerification: true,
              isVerified: profile?.mobile_verified == "1",
            })}
          {details({
            icon: assets.allImage.user,
            value: `${profile?.first_name} ${profile?.last_name}`,
          })}

          {profile?.street_address !== "" &&
            profile?.street_address &&
            details({
              icon: assets.allImage.pin,
              value: profile?.street_address,
            })}
          {false &&
            details({ icon: assets.allImage.calendar, value: "26 May, 1997" })}
          {profile?.gender !== "" &&
            profile?.gender &&
            details({ icon: assets.allImage.male, value: profile?.gender })}
        </View>
        {/* <TouchableOpacity
          onPress={() => {
            Alert.alert(
              "Delete My Account",
              "This action is irreversible! Are you sure you want to delete your account? All your data will be permanently deleted and cannot be undone",
              [
                {
                  style: "destructive",
                  text: "Delete Account",
                  onPress: () => {
                    AllActions(actions, {
                      payload: {
                        reason: "11",
                        description: "Deleted from app classibazaar nepal",
                      },
                      options: {
                        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
                        method: "post",
                        endPoint: "/v3/deactivate_account",
                        types: createRequestTypes("DELETE_ACCOUNT"),
                        bearerToken: false,
                        onSuccess: async (data) => {
                          navigation.replace("Login");
                          await AsyncStorage.removeItem("token");
                        },
                        onFailure: (data) => {},
                        contentType: CONTENT_TYPE.JSON,
                      },
                    });
                  },
                },
                {
                  text: "Cancel",
                  onPress: () => {},
                },
              ],
              { cancelable: true }
            );
          }}
        >
          {details({
            icon: assets.allImage.bin,
            value: "Delete My Account",
            color: "red",
          })}
        </TouchableOpacity> */}
        <TouchableOpacity
          onPress={() => {
            Alert.alert(
              "Logout",
              "You will be logged out and redirected to login.",
              [
                {
                  style: "destructive",
                  text: "Logout",
                  onPress: () => {
                    navigation.navigate("Login");
                  },
                },
                {
                  text: "Cancel",
                  onPress: () => {},
                },
              ],
              { cancelable: true }
            );
          }}
        >
          {details({
            icon: assets.allImage.Logout,
            value: "Logout",
            color: "red",
          })}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default UserProfile;

const styles = StyleSheet.create({
  styleH: { borderBottomWidth: 1, paddingBottom: hp(2) },
  container: { width: wp(68), ...assets.globalStyle.itemInRow },
  container1: {
    ...assets.globalStyle.circlePanelAtWidth(wp(9)),
    backgroundColor: assets.fadedBlue,
    ...assets.globalStyle.itemInCenter,
    marginRight: wp(4),
  },
  styleIcon: {
    ...assets.globalStyle.imageSize(),
  },
  styleTxt: { color: assets.red, ...assets.globalTxt.boldFont(wp(3.2)) },
  styleTxt1: {
    color: assets.theme,
    ...assets.globalTxt.boldFont(wp(3.2)),
  },
  container2: {
    ...assets.globalStyle.circlePanelAtWidth(wp(4)),
    backgroundColor: assets.secondaryBtnColor,
    ...assets.globalStyle.itemInCenter,
  },
  styleIcon1: { tintColor: "white", ...assets.globalStyle.imageSize(wp(2)) },
  tickIcon: {
    ...assets.globalStyle.imageSize(wp(4)),
    tintColor: assets.theme,
    marginRight: wp(2),
  },
  topView: { ...assets.globalStyle.itemInCenter, marginTop: hp(3) },
  nameTxt: { ...assets.globalTxt.boldFont(wp(4.5)), marginTop: hp(1) },
  coinView: { ...assets.globalStyle.itemInRow, marginTop: hp(0.7) },
  coinTxt: {
    ...assets.globalStyle.imageSize(wp(5.5)),
    marginHorizontal: wp(2),
  },
  row: {
    ...assets.globalStyle.itemInRow,
    ...assets.globalStyle.margin,
  },
  adView: {
    ...assets.globalStyle.itemInCenter,
    width: wp(31),
    paddingVertical: hp(1),
  },
  adTxt: {
    color: assets.neutral,
    ...assets.globalTxt.regularFont(wp(3.5)),
  },
});
