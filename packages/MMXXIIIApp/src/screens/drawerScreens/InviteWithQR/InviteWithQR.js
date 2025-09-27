import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  Share,
} from "react-native";
import React, { useState } from "react";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import Clipboard from "@react-native-community/clipboard";
import QR from "react-native-qrcode-svg";
import HeaderTop1 from "@classibazaarnepal-one/appheadertop1/src";
import { appAlert } from "@classibazaarnepal-one/helperfunctons";

const InviteWithQR = ({ navigation, route }) => {
  const { link, qrcode } = route.params;
  const onShare = async (message = "") => {
    try {
      const result = await Share.share({
        message: link,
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

  return (
    <View style={assets.globalStyle.globalBg}>
      <HeaderTop1
        title="Invite "
        leftIcon={assets.allImage.back}
        onpressRight={() => navigation.navigate("Notification")}
        onPressLeft={() => navigation.goBack(null)}
      />
      <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
        <QR value={qrcode} size={200} />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",

            marginTop: hp(4),
          }}
        >
          <View
            style={{
              flexDirection: "row",

              borderWidth: 1,
              borderColor: assets.btnColor,
              alignItems: "center",
              maxWidth: wp(80),
            }}
          >
            <TouchableOpacity
              onPress={onShare}
              style={{
                backgroundColor: assets.green,
                padding: wp(2),
              }}
            >
              <Text
                style={{ color: "white", fontFamily: assets.fontFamily.bold }}
              >
                {" "}
                Invite
              </Text>
            </TouchableOpacity>
            <Text
              style={{ paddingHorizontal: wp(2), maxWidth: wp(60) }}
              numberOfLines={1}
            >
              {link}
            </Text>
          </View>
          <TouchableOpacity
            onPress={async () => {
              await Clipboard.setString(link);
              appAlert("Copied");
            }}
            style={{
              backgroundColor: assets.green,
              paddingVertical: wp(1.5),
              paddingHorizontal: wp(1),
              marginLeft: wp(1),
            }}
          >
            <Image
              source={assets.allImage.copy}
              style={{
                tintColor: "white",
                width: wp(5),
                height: wp(5),
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default InviteWithQR;
