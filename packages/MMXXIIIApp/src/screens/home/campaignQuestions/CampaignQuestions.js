import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import CustomButton from "@classibazaarnepal-one/appbutton";
import { isArray } from "lodash";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import { useDispatch } from "react-redux";
import { CustomAlert } from "@classibazaarnepal-one/helperfunctons";
import { useSelector } from "react-redux";

const queAns = [
  {
    question: "What do you think\nClassibazaar is about?",
    answers: [
      { ans: "Helps to generate leads" },
      { ans: "Helps to find jobs" },
      { ans: "Helps as a reliable platform for buyers and sellers" },
      { ans: "All of the above" },
      { ans: "None of the above" },
    ],
  },
];

const CampaignQuestions = ({ navigation, route }) => {
  const actions = useDispatch();
  const { campaign } = route.params;
  console.log(campaign, "campaign");
  const store = useSelector((state) => {
    return {
      auth: state.auth,
    };
  });
  const { profile } = store.auth;
  const [selectAns, setSelectAns] = useState(false);
  const [answer, setAnswer] = useState({});
  const [loading, setLoading] = useState(false);
  return (
    <View style={assets.globalStyle.globalBg}>
      <View style={assets.globalStyle.marginH}>
        {queAns.map((item, index) => (
          <View>
            <Text style={styles.styleTxt}>QUESTION</Text>
            <Text style={styles.styleTxt1}>{campaign?.question?.question}</Text>
            <View>
              <Text style={styles.styleTxt}>POSSIBLE ANSWERS</Text>

              {isArray(campaign?.answers) &&
                campaign?.answers?.map((item, index) => (
                  <TouchableOpacity
                    onPress={() => {
                      setAnswer(item);
                      setSelectAns(index);
                    }}
                    style={styles.styleView}
                  >
                    <View style={styles.styleView1}>
                      {selectAns === index && (
                        <View style={styles.styleView2} />
                      )}
                    </View>
                    <View style={{ width: wp(73) }}>
                      <Text style={assets.globalTxt.regularFont()}>
                        {item.answer}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
            </View>
          </View>
        ))}
      </View>

      <View style={styles.styleB}>
        <View style={styles.styleB1}>
          <CustomButton
            onPress={() => navigation.goBack(null)}
            isRectangle
            text="Cancel"
            btnTxt={styles.btnTxt}
            styleBtn={styles.styleBtn}
          />
          <CustomButton
            text="Submit"
            isRectangle
            isLoading={loading}
            styleBtn={styles.styleBtn1}
            onPress={() => {
              if (answer?.id) {
                setLoading(true);
                AllActions(actions, {
                  payload: {
                    signup: "0", //user-id
                    campaign_id: campaign.campaign.id,
                    answer: answer.id,
                    first_name: profile?.first_name,
                    last_name: profile?.last_name,
                    phone: profile?.user_mobile,
                    email: profile?.user_email,
                  },
                  options: {
                    baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
                    method: "post",
                    endPoint: "v3/campaign",
                    types: createRequestTypes("JOIN_CAMPAIGN"),
                    bearerToken: false,
                    onSuccess: (response) => {
                      CustomAlert(response.data.message, "success");
                      navigation.navigate("TabRoutes");
                      setLoading(false);
                    },
                    onFailure: () => {
                      setLoading(false);
                    },
                    contentType: CONTENT_TYPE.JSON,
                  },
                });
              } else {
                CustomAlert("Select possible answers");
              }
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default CampaignQuestions;

const styles = StyleSheet.create({
  styleTxt: {
    color: assets.theme,
    ...assets.globalTxt.boldFont(wp(3.8)),
    marginTop: hp(3),
  },
  styleTxt1: { ...assets.globalTxt.heavyFont(wp(4.5)), marginTop: hp(1.5) },
  styleView: {
    backgroundColor: assets.inputBg,
    height: hp(7),
    width: wp(92),
    paddingHorizontal: wp(4),
    marginTop: hp(2),
    ...assets.globalStyle.itemInRow,
  },
  styleView1: {
    borderWidth: 1.8,
    borderColor: assets.borderColor,
    ...assets.globalStyle.circlePanelAtWidth(wp(5.5)),
    marginRight: wp(3),
    ...assets.globalStyle.itemInCenter,
  },
  styleView2: {
    backgroundColor: assets.theme,
    ...assets.globalStyle.circlePanelAtWidth(wp(2.8)),
  },

  styleB: { flex: 1, justifyContent: "flex-end" },
  styleB1: {
    paddingHorizontal: wp(6),
    backgroundColor: "white",
    ...assets.globalStyle.spaceRowItem,
    paddingVertical: hp(2),
    height: hp(10),
  },
  styleBtn: {
    width: wp(42),
    backgroundColor: assets.bg,
  },
  styleBtn1: { width: wp(42) },
  btnTxt: { color: assets.neutral },
});
