import { StyleSheet } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
export const styles = StyleSheet.create({
  inputView: {
    height: hp(6),
    width: wp(92),
    borderWidth: 1,
    borderRadius: wp(2),
    borderColor: assets.borderColor,
    paddingLeft: wp(4),
    paddingRight: wp(4),
    marginTop: hp(1),
    ...assets.globalStyle.spaceRowItem,
  },

  styleImg1: { ...assets.globalStyle.imageSize() },
});
