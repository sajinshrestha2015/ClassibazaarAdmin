import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Share,
  Alert,
} from "react-native";
import React, { useState, useEffect, useMemo } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import CircleWithIcon from "@classibazaarnepal-one/appcirclewithicon";
import ImageWithLoading from "@classibazaarnepal-one/appimagewithloading";
import CustomButton from "@classibazaarnepal-one/appbutton";
import { globalTxt } from "@classibazaarnepal-one/assets";
import moment from "moment";
import { remainingDaysHourTime } from "@classibazaarnepal-one/helperfunctons";
const CampaignDetails = ({ navigation, route }) => {
  const { campaign } = route.params;

  const [TimeSchedule, setTimeSchedule] = useState([
    {
      txt1: remainingDaysHourTime(campaign?.campaign?.finish_date)
        ?.remainingHours,
      txt2: "HRS",
    },
    {
      txt1: remainingDaysHourTime(campaign?.campaign?.finish_date)
        ?.remainingMinutes,
      txt2: "MIN",
    },
    {
      txt1: remainingDaysHourTime(campaign?.campaign?.finish_date)
        ?.remainingSeconds,
      txt2: "SEC",
    },
  ]);
  const onShare = async () => {
    try {
      const result = await Share.share({
        message: "https://www.classibazaar.com/campaign",
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      alert(error.message);
    }
  };
  useEffect(() => {
    let timer = setInterval(() => {
      setTimeSchedule([
        {
          txt1: remainingDaysHourTime(campaign?.campaign?.finish_date)
            ?.remainingHours,
          txt2: "HRS",
        },
        {
          txt1: remainingDaysHourTime(campaign?.campaign?.finish_date)
            ?.remainingMinutes,
          txt2: "MIN",
        },
        {
          txt1: remainingDaysHourTime(campaign?.campaign?.finish_date)
            ?.remainingSeconds,
          txt2: "SEC",
        },
      ]);
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  });

  return (
    <View style={assets.globalStyle.bg}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp(10) }}
      >
        <View>
          <ImageWithLoading
            source={{ uri: campaign?.campaign?.image }}
            style={styles.styleImg}
          />

          <View style={styles.styleHeader}>
            <View style={assets.globalStyle.spaceRowItem}>
              <CircleWithIcon
                onPress={() => navigation.goBack(null)}
                styleView={styles.viewH}
                styleIcon={styles.iconH1}
                icon={assets.allImage.left}
              />
              <CircleWithIcon
                styleView={styles.viewH}
                styleIcon={styles.iconH}
                icon={assets.allImage.share}
                onPress={onShare}
              />
            </View>
          </View>
        </View>
        <View style={assets.globalStyle.marginH}>
          <View style={assets.globalStyle.itemInRow}>
            <View style={styles.styleCard2}>
              <Text style={styles.styleTxt1}>QUIZ</Text>
            </View>
          </View>

          <Text style={{ ...styles.styleTxt2, color: "#000" }}>
            {campaign?.campaign?.name}
          </Text>
          <Text style={{ ...styles.styleTxt3 }}>
            {campaign?.campaign?.subtitle}
          </Text>
          <Text style={{ ...styles.styleTxt4, color: "#000" }}>
            {moment(
              campaign?.campaign?.finish_date,
              "YYYY-MM-DD HH:mm:ss"
            ).format("ll")}
          </Text>

          <View style={styles.container}>
            <Text
              style={{ ...assets.globalTxt.mediumFont(), color: assets.red }}
            >
              Campaign End in
            </Text>
            <View style={assets.globalStyle.itemInCenter}>
              <View
                style={{
                  padding: hp(4),
                  marginTop: hp(2),
                  // backgroundColor: assets.green,
                }}
              >
                <Text style={[assets.globalTxt.boldFont(wp(10))]}>
                  {
                    remainingDaysHourTime(campaign?.campaign?.finish_date)
                      .remainingDays
                  }{" "}
                  Day(s)
                </Text>
              </View>
            </View>
            <View style={styles.container1}>
              {TimeSchedule.map((item, index) => (
                <View
                  style={{ ...styles.container2, flexDirection: "row" }}
                  key={index}
                >
                  <View style={styles.container3}>
                    <Text
                      style={{
                        ...assets.globalTxt.boldFont(wp(6.3)),
                        color: "#000",
                      }}
                    >
                      {item.txt1}
                    </Text>
                    <Text style={styles.styleTxt5}>{item.txt2}</Text>
                  </View>
                  {index !== TimeSchedule.length - 1 && (
                    <View style={{}}>
                      <Text
                        style={{ color: "#000", ...globalTxt.boldFont(20) }}
                      >
                        :
                      </Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>

          <View
            style={{
              ...assets.globalStyle.itemInCenter,
              backgroundColor: assets.fadedBlue,
              paddingVertical: hp(2),
              borderRadius: wp(2),
            }}
          >
            <Text style={assets.globalTxt.regularFont()}>Result Day</Text>
            <View style={{ paddingVertical: hp(1) }}>
              <Text style={styles.styleTxt6}>
                {moment(campaign?.campaign?.result_date, "YYYY-MM-DD").format(
                  "ll"
                )}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={assets.globalStyle.itemInBottom}>
        <CustomButton
          onPress={() => navigation.navigate("CampaignQuestions", { campaign })}
          isRectangle
          text="Join Campaign Now"
        />
      </View>
    </View>
  );
};

export default CampaignDetails;

const styles = StyleSheet.create({
  styleImg: {
    height: hp(40),
    width: wp(100),
    // borderBottomLeftRadius: wp(8),
    // borderBottomRightRadius: wp(8),
  },
  iconH1: { tintColor: "white", ...assets.globalStyle.imageSize(wp(5.5)) },
  iconH: { tintColor: "white", ...assets.globalStyle.imageSize(wp(4)) },
  viewH: {
    backgroundColor: "black",
  },
  styleHeader: {
    position: "absolute",
    width: wp(100),
    marginTop: hp(3),
    paddingHorizontal: wp(4),
  },
  styleCard2: {
    backgroundColor: assets.fadedGreen,
    paddingHorizontal: wp(3),
    paddingVertical: wp(1),
    ...assets.globalStyle.itemInCenter,
    marginTop: hp(2),
    height: hp(4),
    borderRadius: wp(2),
  },
  styleTxt1: { ...assets.globalTxt.boldFont(wp(3.5)), color: assets.theme },
  styleTxt2: { ...assets.globalTxt.boldFont(wp(5)), marginTop: hp(1.5) },
  styleTxt3: {
    color: assets.neutral,
    ...assets.globalTxt.regularFont(wp(3.8)),
    marginTop: hp(1),
  },
  styleTxt4: {
    marginTop: hp(1.5),
    ...assets.globalTxt.mediumFont(wp(4)),
  },
  container: {
    borderTopWidth: 1,
    borderColor: assets.borderColor,
    paddingVertical: hp(2),
    marginTop: hp(1.5),
  },
  container1: {
    flexDirection: "row",
    marginTop: hp(1.5),
  },
  container2: {
    width: wp(92) / 3,
    ...assets.globalStyle.itemInCenter,
  },
  container3: {
    ...assets.globalStyle.itemInCenter,
    // backgroundColor: assets.fadedBlue,
    width: wp(24),
    paddingVertical: hp(3),
  },
  styleTxt5: {
    marginTop: hp(0.5),
    ...assets.globalTxt.regularFont(wp(3.4)),
    color: assets.neutral,
  },
  styleTxt6: { ...assets.globalTxt.boldFont(), color: "#000" },
});
