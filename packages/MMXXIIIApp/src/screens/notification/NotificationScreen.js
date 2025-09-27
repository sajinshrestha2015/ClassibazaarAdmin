import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import React, { useState, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import HeaderTop from "@classibazaarnepal-one/appheadertop";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import AppEmptyCard from "@classibazaarnepal-one/appemptycard/";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import { authTypes } from "@classibazaarnepal-one/auth/src";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import { isArray } from "class-validator";
import { customTimeAgo } from "@classibazaarnepal-one/helperfunctons";
import moment from "moment";

const NotificationScreen = ({ navigation }) => {
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      auth: state.auth,
    };
  });
  const { notifications } = store.auth;
  const [loading, setLoading] = useState(false);
  const loadData = (page = 0) => {
    setLoading(true);
    AllActions(actions, {
      payload: { page: parseInt(page) + 1 },
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
        method: "get",
        endPoint: `/v3/user_notifications`,
        types: authTypes.GET_NOTIFICATION,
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
  const makeSeenNotification = () => {
    AllActions(actions, {
      payload: {},
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
        method: "get",
        endPoint: `/v3/seen_notifications`,
        types: createRequestTypes("MAKE_NOTIFICATION_SEEN"),
        bearerToken: false,
        onSuccess: (response) => {},
        onFailure: () => {},
        contentType: CONTENT_TYPE.JSON,
      },
    });
  };
  useEffect(() => {
    makeSeenNotification();
    loadData();
  }, []);
  return (
    <View style={assets.globalStyle.globalBg}>
      <HeaderTop
        onpressBack={() => navigation.goBack(null)}
        title=" Notifications"
        leftImg={assets.allImage.back}
      />
      <View style={assets.globalStyle.flex1}>
        <FlatList
          // data={[...response]}
          data={
            isArray(notifications?.notifications)
              ? notifications?.notifications
              : []
          }
          contentContainerStyle={{ flexGrow: 1, paddingBottom: hp(10) }}
          ListEmptyComponent={<AppEmptyCard />}
          onEndReached={() => {
            if (notifications?.has_next_page)
              loadData(notifications?.current_page);
          }}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={loadData} />
          }
          onEndReachedThreshold={0.1}
          ListFooterComponent={() => {
            if (notifications?.current_page) {
              loading && <ActivityIndicator size="small" />;
            }
          }}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => <></>}
        />
      </View>
    </View>
  );
};

export default NotificationScreen;
const styles = StyleSheet.create({});
