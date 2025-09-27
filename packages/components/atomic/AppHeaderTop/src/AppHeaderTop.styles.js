import { StyleSheet } from "react-native";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
export const styles = StyleSheet.create({
  container: {
    width: wp(100),
    borderBottomWidth: 0.8,
    paddingHorizontal: wp(4),
    borderColor: assets.borderColor,
    ...assets.globalStyle.spaceRowItem,
    backgroundColor: "white",
    paddingBottom: hp(1.5),
    paddingTop: hp(2),
  },
  styleTxt: {
    fontFamily: assets.fontFamily.medium,
    fontSize: wp(4.5),
    marginLeft: wp(5),
    color: "#000",
  },
});
