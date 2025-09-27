import { StyleSheet } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
export const styles = StyleSheet.create({
  styleMenu: {
    height: hp(7),
    width: wp(92),
    borderWidth: 1,
    borderRadius: wp(2),
    paddingHorizontal: wp(4),
    marginTop: hp(1),
    borderColor: assets.borderColor,
    ...assets.globalStyle.spaceRowItem,
    backgroundColor: "white",
  },

  styleMenuTxt: {
    fontFamily: assets.fontFamily.regular,
    marginLeft: wp(2),
    fontSize: wp(3.4),
  },
  styleMenuImg1: {
    ...assets.globalStyle.imageSize(),
  },
  styleMenu1: {
    marginTop: hp(8),
    width: wp(92),
    height: hp(20),
  },
  styleMenu2: {
    height: hp(3),
    borderBottomWidth: 1,
    borderColor: assets.borderColor,
    marginTop: hp(1),
    paddingLeft: wp(4),
  },
  styleMenuTxt2: {
    fontFamily: assets.fontFamily.regular,
    fontSize: wp(3.2),
  },
  styleTxt: {
    marginTop: hp(2),
    fontFamily: assets.fontFamily.regular,
    color: "black",
  },
});
