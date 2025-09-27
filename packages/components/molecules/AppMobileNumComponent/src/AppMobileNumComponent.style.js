import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
  menuTitleTxt: {
    fontFamily: assets.fontFamily.regular,
    fontSize: wp(3.8),
    marginTop: hp(2),
    color: "black",
  },
  menuContainer: {
    ...assets.globalStyle.itemInRow,
    borderWidth: 1,
    marginTop: hp(1),
    borderRadius: wp(2),
    borderColor: assets.borderColor,
    paddingRight: wp(4),
  },
  styleMenu: {
    height: hp(6),
    paddingHorizontal: wp(2),
    // width: wp(23),
    ...assets.globalStyle.spaceRowItem,

    flex: 1,
  },
  styleMenu1: {
    marginTop: hp(6),
    width: wp(23),
    // height: hp(15),
  },
  styleMenu2: {
    height: hp(3.5),
    ...assets.globalStyle.itemInRow,
    paddingHorizontal: wp(2),
  },
  styleMenuTxt: {
    fontFamily: assets.fontFamily.regular,
    fontSize: wp(3.2),
  },
  styleMenuTxt1: {
    fontFamily: assets.fontFamily.regular,
    fontSize: wp(3.2),
    marginLeft: wp(1),
  },
  menuBorder: {
    height: hp(3),
    width: wp(0.01),
    borderWidth: 0.5,
    backgroundColor: assets.borderColor,
    borderColor: assets.borderColor,
  },
  menuTxtInput: {
    paddingHorizontal: wp(3),
    // width: wp(55),
    fontSize: wp(3.4),
    flex: 1,
  },
  tickView: {
    ...assets.globalStyle.circlePanelAtWidth(wp(5)),
    backgroundColor: assets.secondaryBtnColor,
    marginLeft: wp(4),
  },
  styleTick: {
    tintColor: "white",
    ...assets.globalStyle.imageSize(wp(2.5)),
  },
});
