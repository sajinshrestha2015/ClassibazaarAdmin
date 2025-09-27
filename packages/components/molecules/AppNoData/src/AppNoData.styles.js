import { StyleSheet } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
export const style = StyleSheet.create({
  container: {
    marginTop: hp(3),
    borderWidth: wp(0.3),
    borderRadius: wp(1),
    overflow: "hidden",
    borderColor: assets.btnColor,
  },
  txtInputStyle: {
    height: wp(12),
    width: wp(12),
    fontSize: wp(4.5),
    textAlign: "center",
    fontFamily: assets.fontFamily.medium,
    backgroundColor: "white",
    opacity: 0.7,
    color: "black",
  },
});
