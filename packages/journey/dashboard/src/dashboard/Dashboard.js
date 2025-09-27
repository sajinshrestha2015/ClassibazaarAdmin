import {
  View,
  ScrollView,
  RefreshControl,
  BackHandler,
  Alert,
  Text,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import HeaderTop1 from "@classibazaarnepal-one/appheadertop1";
import { useFocusEffect } from "@react-navigation/native";
import { CONTENT_TYPE } from "@classibazaarnepal-one/react-api";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import { authTypes } from "@classibazaarnepal-one/auth/src";
import { useSelector } from "react-redux";
import _ from "lodash";
// import { CartesianChart, Line } from "victory-native";

const Dashboard = ({ navigation }) => {
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      homeData: state.auth.response,
      profile: state.auth.profile,
    };
  });
  const { first_name } = store.profile;
  const {
    ads,
    agent_requests,
    featured,
    inactive,
    pending_reports,
    total_reports,
    total_users,
    total_users_today,
    site_views,
  } = store.homeData;
  const [loading, setLoading] = useState(false);

  const onBack = () => {
    Alert.alert("Hold On!", "Are you sure you want to exit?", [
      {
        text: "Cancel",
        onPress: () => null,
        style: "cancel",
      },
      {
        text: "YES",
        onPress: () => {
          BackHandler.exitApp();
        },
      },
    ]);
    return true;
  };
  useFocusEffect(
    React.useCallback(() => {
      BackHandler.addEventListener("hardwareBackPress", onBack);
      return () => BackHandler.removeEventListener("hardwareBackPress", onBack);
    }, [])
  );

  const getDashboard = () => {
    setLoading(true);
    AllActions(actions, {
      payload: {},
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/admin/",
        method: "get",
        endPoint: `/dashboard`,
        types: authTypes.GET_HOME,
        bearerToken: false,
        onSuccess: (response) => {
          setLoading(false);
        },
        onFailure: () => {
          setLoading(false);
        },
        contentType: CONTENT_TYPE.JSON,
      },
    });
  };
  useEffect(() => {
    getDashboard();
  }, []);
  const data = [
    {
      number: ads,
      title: "Total Ad Posted",
    },
    {
      number: featured,
      title: "Featured Ads",
    },
    {
      number: inactive,
      title: "Inactive Ads",
    },
    {
      number: agent_requests,
      title: "Agent Requests",
    },
    {
      number: total_reports,
      title: "Reported Ads",
    },
    {
      number: pending_reports,
      title: "Pending Reported Ads",
    },
    {
      number: total_users,
      title: "Users",
    },
    {
      number: total_users_today,
      title: "Today's Users",
    },
  ];
  return (
    <View
      style={[
        assets.globalStyle.globalBg,
        { backgroundColor: assets.fadedGreen },
      ]}
    >
      <HeaderTop1
        onPressLeft={() => navigation.navigate("UserProfile")}
        isImg={true}
        onpressRight={() => {
          // Linking.openURL("maps://app?saddr=100+101&daddr=1j00+102");
          navigation.navigate("Notification");
        }}
        styleView={{ backgroundColor: assets.fadedGreen }}
        name={first_name?.[0]}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(10),
          paddingHorizontal: hp(2),
          flex: 1,
        }}
        refreshControl={
          <RefreshControl onRefresh={getDashboard} refreshing={loading} />
        }
      >
        <View
          style={[
            assets.globalStyle.spaceRowItem,
            { flexWrap: "wrap", rowGap: 15 },
          ]}
        >
          {data.map((item, index) => {
            return (
              <View
                key={index}
                style={[
                  assets.globalStyle.itemInCenter,
                  {
                    height: hp(16),
                    width: hp(20),
                    borderWidth: 1,
                    backgroundColor: assets.white,
                    borderColor: assets.neutralGrey,
                    borderRadius: hp(1),
                    rowGap: 10,
                  },
                ]}
              >
                <Text
                  style={{
                    color: assets.theme,
                    fontWeight: "bold",
                    fontSize: hp(4),
                  }}
                >
                  {item.number}
                </Text>
                <Text
                  style={{
                    fontWeight: "bold",
                    fontSize: hp(2),
                  }}
                >
                  {item.title}
                </Text>
              </View>
            );
          })}
        </View>
        {/* <CartesianChart data={site_views} xKey="x" yKeys={["y"]}>
          {({ points }) => (
            //👇 pass a PointsArray to the Line component, as well as options.
            <Line
              points={points.y}
              color="red"
              strokeWidth={3}
              animate={{ type: "timing", duration: 300 }}
            />
          )}
        </CartesianChart> */}
      </ScrollView>
    </View>
  );
};

export default Dashboard;
