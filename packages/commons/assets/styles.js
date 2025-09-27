import { fontFamily, fontSizes } from "./fonts";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "./index";

/* export const fontStyles = {
  h1: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.h1,
    lineHeight: 30,
  },
  h2: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.h2,
    lineHeight: 28,
  },
  h3: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.h3,
    lineHeight: 24,
  },
  h4: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.h4,
    lineHeight: 20,
  },
  body: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.body,
    lineHeight: 23,
  },
  labels: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.labels,
    lineHeight: 28,
  },
  link: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.link,
    lineHeight: 28,
  },
  secondary: {
    fontFamily: fontFamily.NotoSans.Regular,
    fontSize: fontSizes.secondary,
    lineHeight: 28,
  },
  cta: {
    fontFamily: fontFamily.NotoSans.Bold,
    fontSize: fontSizes.cta,
    lineHeight: 28,
  },
};
 */
export const appStyles = {
  globalBackground: { flex: 1, backgroundColor: assets.neutralColor },
  bg: { flex: 1, backgroundColor: assets.neutralColor },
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
  styleImg5: {
    height: wp(5),
    width: wp(5),
  },
  styleImg6: {
    height: wp(6),
    width: wp(6),
  },
  marginH: { marginHorizontal: wp(4) },
  flex1: { flex: 1 },
  txtInputStyle: {
    height: hp(7),
    width: wp(92),
    borderWidth: 1,
    borderRadius: wp(2),
    borderColor: assets.neutralDarkColor,
    paddingHorizontal: wp(4),
    color: "black",
  },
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

  //
  squareViewIcon: {
    height: wp(12),
    width: wp(12),
    borderRadius: wp(3),
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },

  cardView: {
    paddingHorizontal: wp(4),
    marginHorizontal: wp(4),
    marginTop: hp(2),
    paddingVertical: hp(2),
    borderRadius: wp(2),
    backgroundColor: assets.neutralColor,
  },

  //For mostly used text style
  titleTxt: {
    fontSize: wp(4),
    color: assets.textDarkColor,
  },
  mediumTitleTxt: {
    fontSize: wp(3.8),
    color: assets.textDarkColor,
  },
  priceTxt: {
    color: assets.textColor,
    fontSize: wp(6),
  },
  cardTitle: {
    fontSize: wp(4),
    color: assets.textColor,
  },
  subTitle: {
    marginTop: hp(0.5),
    fontSize: wp(3.4),
    color: assets.textColor,
  },
  nameTxt: {
    fontSize: wp(3.5),
    color: assets.textColor,
  },
  descriptionTxt: {
    color: assets.textColor,
    marginTop: hp(2),
  },
  tagTxt: {
    color: assets.textColor,
    marginTop: hp(1),
  },
  dateTxt: {
    color: assets.textColor,
    marginTop: hp(1),
    fontSize: wp(3.2),
  },
  circlePanelAtWidth: (w = wp(3)) => {
    return { width: w, height: w, borderRadius: wp(100) };
  },
  headerTxt: {
    fontSize: wp(6),
    marginTop: hp(3),
    color: assets.textColor,
  },
  headerTxt1: { color: assets.textColor },

  regularTxt: {
    fontSize: wp(3.8),
  },
};
