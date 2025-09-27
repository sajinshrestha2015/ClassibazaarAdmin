import HeaderTop from "@classibazaarnepal-one/appheadertop";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import { useDispatch } from "react-redux";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import HTML from "react-native-render-html";
import { isEmpty } from "lodash";
const TermCondition = ({ navigation }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [termsConditions, setTermsConditions] = useState({
    article_details: null,
  });
  const loadData = (page = 1) => {
    AllActions(dispatch, {
      payload: {},
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
        method: "GET",
        endPoint: "deal/page?page_id=9",
        types: createRequestTypes("TERMS_AND_CONDITIONS"),
        bearerToken: false,
        onSuccess: (data) => {
          setLoading(false);
          setTermsConditions(data.data);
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
        title="Terms & Conditions"
        onpressBack={() => navigation.goBack(null)}
      />

      {isEmpty(termsConditions.article_details) ? (
        <View style={styles.container}>
          <Text style={styles.styleTxt}>
            {" "}
            Terms{"\n"}&{"\n"}Conditions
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
            source={{ html: termsConditions?.article_details }}
            contentWidth={wp(100)}
          />
        </ScrollView>
      )}
    </View>
  );
};

export default TermCondition;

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
    fontSize: wp(7.5),
  },
  styleTxt1: {
    marginTop: hp(2),
    fontFamily: assets.fontFamily.regular,
    fontSize: wp(3.8),
    textAlign: "center",
    color: assets.subTitle,
  },
});
