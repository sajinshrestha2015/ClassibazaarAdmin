import * as assets from "@classibazaarnepal-one/assets";
import { StyleSheet } from "react-native";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
export const styles = StyleSheet.create({
  styleImg: {
    height: wp(44),
    width: wp(44),
    paddingHorizontal: wp(4),
  },
  circleView: { marginTop: hp(1), alignSelf: "flex-end" },
});
