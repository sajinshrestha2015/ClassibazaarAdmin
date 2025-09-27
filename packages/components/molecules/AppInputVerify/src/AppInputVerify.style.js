import * as assets from "@classibazaarnepal-one/assets";
import { StyleSheet } from "react-native";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
export const styles = StyleSheet.create({
  tickView: {
    backgroundColor: assets.btnColor,
    ...assets.globalStyle.circlePanelAtWidth(wp(4.2)),
    marginLeft: wp(4),
  },
  styleTick: {
    tintColor: "white",
    ...assets.globalStyle.imageSize(wp(2.5)),
  },
});
