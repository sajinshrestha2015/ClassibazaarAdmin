import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import CustomButton from "@classibazaarnepal-one/appbutton";
import * as assets from "@classibazaarnepal-one/assets";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
const VerifyPhonePopup = ({
  verifyPhone = false,
  setVerifyPhone = () => {},
  onPress = () => {},
  number = "",
}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={verifyPhone}
      onRequestClose={() => setVerifyPhone(false)}
    >
      <View style={styles.verifyModal}>
        <View style={styles.verifyModalView}>
          <TouchableOpacity onPress={() => setVerifyPhone(false)}>
            <Image
              resizeMode="contain"
              source={assets.allImage.cross}
              style={styles.crossIcon}
            />
          </TouchableOpacity>

          <View style={styles.verifyModalCenter}>
            <Image
              resizeMode="contain"
              source={assets.allImage.verifyPhone}
              style={assets.globalStyle.imageSize(wp(18))}
            />
            <Text style={styles.verifyTxt}>Verify your phone</Text>
            <Text style={styles.verifyTxt1}>
              Please confirm your phone number{"\n"}({number}) to prove your
              identity.
            </Text>
          </View>
          <View style={assets.globalStyle.lineBorder} />
          <CustomButton onPress={onPress} text="Verify Now" />
        </View>
      </View>
    </Modal>
  );
};

export default VerifyPhonePopup;

const styles = StyleSheet.create({
  verifyModal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  verifyModalView: {
    backgroundColor: "white",
    borderTopLeftRadius: wp(6),
    borderTopRightRadius: wp(6),
    ...assets.globalStyle.paddingV,
  },
  crossIcon: {
    ...assets.globalStyle.imageSize(wp(5)),
    alignSelf: "flex-end",
  },
  verifyModalCenter: { alignItems: "center" },
  verifyTxt: {
    fontSize: 20,
    marginTop: hp(2),
    fontFamily: assets.fontFamily.bold,
  },
  verifyTxt1: {
    textAlign: "center",
    fontSize: 14,
    marginTop: hp(2),
    fontFamily: assets.fontFamily.regular,
  },
});
