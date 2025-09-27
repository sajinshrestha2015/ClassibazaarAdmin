import * as assets from "@classibazaarnepal-one/assets";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";

export const globalTxt = {
  //text
  heavyFont: (w = wp(4)) => {
    return { fontSize: w, fontFamily: assets.fontFamily.heavy };
  },
  boldFont: (w = wp(4)) => {
    return { fontSize: w, fontFamily: assets.fontFamily.bold };
  },
  mediumFont: (w = wp(4)) => {
    return { fontSize: w, fontFamily: assets.fontFamily.medium };
  },
  regularFont: (w = wp(3.8)) => {
    return {
      fontSize: w,
      fontFamily: assets.fontFamily.regular,
    };
  },
  semiBoldFont: (w = wp(4)) => {
    return { fontSize: w, fontFamily: assets.fontFamily.semiBold };
  },
  heavyFontTheme: (w = wp(4)) => {
    return {
      fontSize: w,
      fontFamily: assets.fontFamily.heavy,
      color: assets.theme,
    };
  },
  boldFontTheme: (w = wp(4)) => {
    return {
      fontSize: w,
      fontFamily: assets.fontFamily.bold,
      color: assets.theme,
    };
  },

  //For mostly used text style
  titleTxt: {
    fontFamily: assets.fontFamily.medium,
    fontSize: 16,
    color: assets.headerTxt,
  },
  cardTitle: {
    //was bold before
    fontFamily: assets.fontFamily.medium,
    fontSize: wp(4),
    color: assets.headerTxt,
  },
  subTitleTxt: {
    fontFamily: assets.fontFamily.regular,
    fontSize: wp(3.6),
    color: assets.subTitle,
  },
  touchableTxt: {
    fontFamily: assets.fontFamily.regular,
    color: assets.touchableTxt,
    fontSize: wp(3.2),
  },
  descriptionTxt: {
    fontFamily: assets.fontFamily.regular,
    color: assets.descriptionColor,
    marginTop: hp(1),
    fontSize: wp(3.4),
  },
  desTxt1: {
    fontFamily: assets.fontFamily.regular,
    color: assets.neutral,
    marginTop: hp(1),
    fontSize: wp(3.4),
  },
  dateTxt: {
    fontFamily: assets.fontFamily.light,
    fontSize: wp(3.2),
    // color: assets.dateColor,
    marginTop: wp(1),
    color: assets.darkGrey,
  },
  headerTxt: {
    fontFamily: assets.fontFamily.heavy,
    fontSize: wp(4.8),
    color: assets.theme,
  },

  redTxt: {
    fontFamily: assets.fontFamily.regular,
    color: assets.red,
  },
  whiteTxt: {
    fontFamily: assets.fontFamily.regular,
    color: "white",
  },
  locationTxt: {
    fontSize: wp(3),
    fontFamily: assets.fontFamily.regular,
    color: assets.locationColor,
  },
};
