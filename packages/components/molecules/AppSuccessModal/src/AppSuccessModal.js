import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import CustomButton from "@classibazaarnepal-one/appbutton";
import { styles } from "./AppSuccessModal.style";
import { Pop } from "../assets";
// let loader = require("../../constants/loader/loader.json");
// import LottieView from 'lottie-react-native';

/**
 * @function AppSuccessModal receives props and returns jsx elements
 * @param {object} props
 * @returns {JSX.Element}
 */
const AppSuccessModal = ({
  txtC = "Congratulations!",
  txt,
  txt1,
  showBtns = false,
  btnLeftTxt,
  btnRightTxt,
  onpressLeftBtn,
  onpressRightBtn,
  showLoader = true,
  onpress,
}) => {
  return (
    <TouchableOpacity
      onPress={onpress}
      style={{
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.6)",
        ...assets.globalStyle.itemInCenter,
      }}
    >
      <View style={styles.styleModal}>
        <View style={{ paddingHorizontal: wp(6), alignItems: "center" }}>
          <Image
            resizeMode="contain"
            source={Pop}
            style={assets.globalStyle.imageSize(wp(40))}
          />
          <Text
            style={[assets.globalTxt.heavyFont(wp(6)), { marginTop: hp(2) }]}
          >
            {txtC}
          </Text>
          <Text style={styles.ModalTxt}>{txt}</Text>
          <Text style={styles.ModalTxt}>{txt1}</Text>
          {/* {showLoader && (
            <LottieView
              source={loader}
              autoPlay
              loop
              style={{
                ...assets.globalStyle.imageSize(wp(18)),
                alignSelf: 'center',
              }}
            />
          )} */}
        </View>
        {showBtns && (
          <View
            style={{
              marginTop: hp(2),
              borderTopWidth: 1,
              borderColor: assets.borderColor,
              paddingTop: hp(2),
              paddingHorizontal: wp(4),
            }}
          >
            <View style={assets.globalStyle.spaceRowItem}>
              <CustomButton
                onPress={onpressLeftBtn}
                isRectangle
                text={btnLeftTxt}
                textOverride={styles.btnTxtM}
                styleOverride={styles.styleBtnM}
              />
              <CustomButton
                onPress={onpressRightBtn}
                isRectangle
                text={btnRightTxt}
                styleOverride={styles.styleBtnM1}
              />
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
AppSuccessModal.propTypes = {
  txtC: PropTypes.string,
  txt: PropTypes.string,
  txt1: PropTypes.string,
  showBtns: PropTypes.bool,
  btnLeftTxt: PropTypes.string,
  btnRightTxt: PropTypes.string,
  onpressLeftBtn: PropTypes.func,
  onpressRightBtn: PropTypes.func,
  showLoader: PropTypes.bool,
  onpress: PropTypes.func,
};
export default AppSuccessModal;
