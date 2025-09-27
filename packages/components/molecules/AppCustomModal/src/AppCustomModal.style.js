import { StyleSheet } from "react-native";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
export const styles = StyleSheet.create({
  resetBtn: {
    width: wp(30),
    height: hp(6),
    backgroundColor: "white",
  },
  resetBtnTxt: { color: assets.red, fontSize: wp(3.8) },
  applyBtn: { width: wp(55), height: hp(6) },
});
