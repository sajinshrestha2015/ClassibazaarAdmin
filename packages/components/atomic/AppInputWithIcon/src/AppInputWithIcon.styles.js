import { StyleSheet } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
export const styles = StyleSheet.create({
  inputView: {
    ...assets.globalStyle.txtInputStyle,
    marginTop: hp(1),
    ...assets.globalStyle.spaceRowItem,
  },
  inputView1: { flex: 1 },
  styleImg1: { ...assets.globalStyle.imageSize(), tintColor: "black" },
});
