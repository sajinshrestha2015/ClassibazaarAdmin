import * as assets from "@classibazaarnepal-one/assets";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";

export const globalStyle = {
  globalBg: { flex: 1, backgroundColor: assets.bgColor },
  bg: { flex: 1, backgroundColor: assets.bgColor1 },
  itemInCenter: { alignItems: "center", justifyContent: "center" },
  itemInRow: { alignItems: "center", flexDirection: "row" },
  itemInBottom: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: hp(3),
  },
  spaceRowItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  spaceMargin: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2.5),
    marginHorizontal: wp(4),
  },
  spaceMarginT: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2.5),
  },
  rowTop: {
    flexDirection: "row",
    marginTop: hp(2.5),
  },
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  marginH: { marginHorizontal: wp(4) },
  margin: { marginTop: hp(3), marginHorizontal: wp(4) },
  paddingH: { paddingTop: hp(3), paddingHorizontal: wp(4) },
  paddingV: { paddingVertical: hp(2.5), paddingHorizontal: wp(4) },

  flex1: { flex: 1 },

  //MAKINGVIEW

  txtInputStyle: {
    height: hp(6),
    width: wp(92),
    borderWidth: 1,
    borderRadius: wp(2),
    borderColor: assets.borderColor,
    paddingHorizontal: wp(4),
  },

  inputStyleH: {
    height: hp(18),
    textAlignVertical: "top",
    paddingVertical: hp(2),
  },

  viewCard: {
    borderBottomWidth: 0.8,
    borderColor: assets.borderColor,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
  },

  //mostly used View
  squareView: (w = wp(12), r = wp(3)) => {
    return {
      width: w,
      height: w,
      borderRadius: r,
      backgroundColor: "white",
      alignItems: "center",
      justifyContent: "center",
    };
  },
  cardView: {
    paddingHorizontal: wp(4),
    marginHorizontal: wp(4),
    marginTop: hp(2),
    paddingVertical: hp(2),
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: assets.borderColor,
  },

  cardView1: {
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(4),
    backgroundColor: "white",
    marginBottom: hp(2),
  },

  //images
  imageSize: (w = wp(5)) => {
    return { width: w, height: w };
  },

  //Circle
  circlePanelAtWidth: (w = wp(5)) => {
    return { width: w, height: w, borderRadius: wp(100) };
  },

  //borders
  bottomBorder: {
    borderBottomWidth: 0.8,
    borderColor: assets.borderColor,
  },

  styleBorder: {
    borderWidth: 1,
    borderColor: assets.borderColor,
  },

  lineBorder: {
    borderBottomWidth: 0.8,
    borderColor: assets.borderColor,
    marginVertical: hp(2),
  },

  //shadows
  shadow: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  //gapSpace
  gap: {
    height: wp(2),
    backgroundColor: assets.bgColor1,
  },
};
