import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  styleBell1: {
    position: "absolute",
    backgroundColor: assets.red,
    ...assets.globalStyle.itemInCenter,
    ...assets.globalStyle.circlePanelAtWidth(wp(4)),
    left: wp(3),
    top: hp(-0.8),
  },
  bellTxt: {
    color: "white",
    ...assets.globalTxt.regularFont(wp(2.5)),
  },
});
