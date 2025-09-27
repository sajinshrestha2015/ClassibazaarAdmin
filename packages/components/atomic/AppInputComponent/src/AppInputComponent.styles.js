import { StyleSheet } from "react-native";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
export const styles = StyleSheet.create({
  headerTxt: { marginTop: hp(2), ...assets.globalTxt.heavyFontTheme(wp(5.8)) },
  styleTxt: { ...assets.globalTxt.subTitleTxt, marginTop: hp(0.8) },
});
