import { StyleSheet } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
export const styles = StyleSheet.create({
  styleModal: {
    backgroundColor: "white",
    width: wp(92),
    minHeight: hp(45),
    marginHorizontal: wp(4),
    borderRadius: wp(5),
    paddingVertical: hp(4),
  },
  ModalTxt: {
    ...assets.globalTxt.regularFont(wp(3.8)),
    marginTop: hp(2),
    textAlign: "center",
  },
  styleBtnM: {
    backgroundColor: "white",
    width: wp(40),
    backgroundColor: assets.fadedBlue,
  },
  styleBtnM1: {
    width: wp(40),
  },
  btnTxtM: { color: assets.btnColor },
});
