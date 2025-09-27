import HeaderTop from "@classibazaarnepal-one/appheadertop";
import * as assets from "@classibazaarnepal-one/assets";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import HTML from "react-native-render-html";
import { isEmpty } from "lodash";

const PrivacyPolicy = ({ navigation }) => {
  const dispatch = useDispatch();
  const store = useSelector((state) => {
    return { blank: state.blank, privacyPolicy: state.privacyPolicy };
  });
  const [loading, setLoading] = useState(false);
  const [privacyPolicies, setPrivacyPolicies] = useState({
    article_details: null,
  });
  const loadData = (page = 1) => {
    AllActions(dispatch, {
      payload: {},
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
        method: "GET",
        endPoint: "deal/page?page_id=10",
        types: createRequestTypes("PRIVACY_POLICIES"),
        bearerToken: false,
        onSuccess: (data) => {
          setLoading(false);
          setPrivacyPolicies(data.data);
        },
        onFailure: (data) => {
          setLoading(false);
        },
        contentType: CONTENT_TYPE.JSON,
      },
    });
  };
  useEffect(() => {
    loadData();
  }, []);
  return (
    <View style={assets.globalStyle.globalBg}>
      <HeaderTop
        title="Privacy & Policy"
        onpressBack={() => navigation.goBack(null)}
      />

      {isEmpty(privacyPolicies?.article_details) ? (
        <View style={styles.container}>
          <Text style={styles.styleTxt}>
            {" "}
            Privacy{"\n"}&{"\n"}Policy
          </Text>
          <Text style={styles.styleTxt1}>
            This is the browser preview of terms &{"\n"}conditions
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: wp(4) }}
        >
          <HTML
            source={{ html: privacyPolicies?.article_details }}
            contentWidth={wp(100)}
          />
        </ScrollView>
      )}
    </View>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: wp(4),
    ...assets.globalStyle.itemInCenter,
  },
  styleTxt: {
    color: assets.theme,
    textAlign: "center",
    fontFamily: assets.fontFamily.bold,
    fontSize: wp(7),
  },
  styleTxt1: {
    marginTop: hp(2),
    fontFamily: assets.fontFamily.regular,
    fontSize: wp(3.8),
    textAlign: "center",
    color: assets.subTitle,
  },
});
