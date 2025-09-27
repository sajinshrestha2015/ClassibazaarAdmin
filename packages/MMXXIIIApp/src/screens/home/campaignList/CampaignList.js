import { StyleSheet, Text, View, FlatList, ScrollView } from "react-native";
import React, { useState, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import HeaderTop from "@classibazaarnepal-one/appheadertop";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import { useDispatch } from "react-redux";
import { createRequestTypes } from "@classibazaarnepal-one/react-api";
import { isEmpty } from "lodash";
import {
  remainingDays,
  remainingDaysHourTime,
} from "@classibazaarnepal-one/helperfunctons";
import moment from "moment";
import AppEmptyCard from "@classibazaarnepal-one/appemptycard/src";

const CampaignList = ({ navigation }) => {
  const [campaign, setCampaign] = useState();
  const actions = useDispatch();
  const getCampaign = () => {
    AllActions(actions, {
      payload: null,
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
        method: "get",
        endPoint: "v3/campaign",
        types: createRequestTypes("GET_CAMPAIGN"),
        bearerToken: false,
        onSuccess: (response) => {
          setCampaign(response?.data);
        },
        onFailure: () => {
          setCampaign();
        },
        contentType: false,
      },
    });
  };
  useEffect(() => {
    getCampaign();
  }, []);
  return (
    <View style={assets.globalStyle.globalBg}>
      <HeaderTop
        leftIcon={assets.allImage.back}
        onpressBack={() => navigation.goBack(null)}
        title="Campaign"
        showRightImg={false}
        rightImg={assets.allImage.Search}
      />
      <View style={assets.globalStyle.flex1}>
        {/* <FlatList
          data={[0, 1, 2]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <CampaignCard
              mainViewStyle={styles.styleView}
              styleImg={styles.styleView1}
              infoView={styles.styleView2}
              styleInfoTxt={assets.globalTxt.boldFont(wp(4))}
              onpressDetails={() => navigation.navigate("CampaignDetails")}
            />
          )}
        /> */}
        {!isEmpty(campaign?.campaign) ? (
          <View>
            <CampaignCard
              mainViewStyle={{
                width: undefined,
                marginRight: wp(4),
              }}
              styleImg={{ width: wp(90) }}
              item={{
                image: { uri: campaign?.campaign?.image },
                endsIn: remainingDaysHourTime(campaign?.campaign?.finish_date)
                  .remainingDays,
                type: "QUIZ",
                info: campaign?.campaign?.name,
              }}
              onpressDetails={() =>
                navigation.navigate("CampaignDetails", { campaign })
              }
            />
          </View>
        ) : (
          <AppEmptyCard />
        )}
      </View>
    </View>
  );
};

export default CampaignList;

const styles = StyleSheet.create({
  styleView: {
    width: wp(92),
    marginLeft: 0,
    alignSelf: "center",
    marginBottom: hp(2),
  },
  styleView1: { width: wp(92), height: hp(25) },
  styleView2: { width: wp(92) },
});
