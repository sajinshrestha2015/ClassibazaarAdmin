import { StyleSheet } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
export const styles = StyleSheet.create({
  inputView: {
    ...assets.globalStyle.txtInputStyle,
    marginTop: hp(1),
    ...assets.globalStyle.spaceRowItem,
  },
  inputView1: { width: wp(75) },
  styleImg1: {
    ...assets.globalStyle.imageSize(wp(6)),
    tintColor: assets.lightGrey,
  },
});
