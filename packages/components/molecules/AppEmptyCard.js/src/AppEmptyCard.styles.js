import { StyleSheet } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
export const styles = StyleSheet.create({
  styleView: {
    marginLeft: wp(4),
    marginTop: hp(2),
    width: wp(60),
    overflow: "hidden",
  },
  styleImg: {
    flex: 1,
    height: hp(18),
    width: wp(60),
    paddingHorizontal: wp(3),
    paddingVertical: hp(1),
  },
  styleView1: { flex: 1, justifyContent: "flex-end" },
  styleView2: {
    backgroundColor: "white",
    borderRadius: wp(6),
    ...assets.globalStyle.itemInCenter,
    paddingHorizontal: wp(3),
    height: hp(3.2),
  },
  container6: {
    flexDirection: "row",
    marginTop: hp(0.8),
    width: wp(50),
  },
  styleIcon: {
    tintColor: assets.red,
    ...assets.globalStyle.imageSize(wp(4.5)),
    marginRight: wp(2),
  },
  styleStar: {
    tintColor: "orange",
    ...assets.globalStyle.imageSize(wp(4)),
    marginRight: wp(2),
  },

  titleTxt: { ...assets.globalTxt.titleTxt, marginTop: hp(1) },
  styleTxt1: {
    color: assets.theme,
    ...assets.globalTxt.boldFont(wp(4)),
    marginLeft: wp(1),
  },
  styleView3: { ...assets.globalStyle.itemInRow, marginTop: hp(2) },
  styleTxt: {
    ...assets.globalTxt.boldFont(wp(4)),
    color: assets.neutral,
    textDecorationLine: "line-through",
  },
  styleView4: { ...assets.globalStyle.spaceRowItem, marginTop: hp(1) },
  styleTxt2: {
    color: assets.neutral,
    ...assets.globalTxt.regularFont(wp(2.8)),
    marginLeft: wp(1),
  },
});
