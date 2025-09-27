import { StyleSheet } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
export const styles = StyleSheet.create({
  selectView: {
    paddingHorizontal: wp(4),
    height: hp(5),
    ...assets.globalStyle.itemInRow,
    marginTop: hp(1.5),
    marginRight: wp(3),
    borderRadius: wp(6),
    borderColor: assets.borderColor,
  },
  tickIcon: {
    ...assets.globalStyle.imageSize(wp(3.2)),
    marginRight: wp(2),
    tintColor: "white",
  },
});
