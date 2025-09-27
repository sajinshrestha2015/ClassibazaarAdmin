import { StyleSheet } from "react-native";
import { wp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
export const styles = StyleSheet.create({
  styleHeader: {
    paddingHorizontal: wp(4),
    backgroundColor: "white",
    marginTop: hp(2),
  },
  styleHeader1: {
    ...assets.globalStyle.txtInputStyle,
    ...assets.globalStyle.spaceRowItem,
    backgroundColor: assets.bg,
    borderRadius: wp(6),
    borderWidth: 0,
    width: wp(77),
  },
  styleTxtInput: { marginLeft: wp(2), width: wp(47) },
});
