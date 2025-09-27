import { Platform } from "react-native";

export const fontSizes = {
  h1: 28,
  h2: 25,
  h3: 19,
  h4: 16,
  body: 16,
  labels: 12,
  link: 16,
  secondary: 14,
  cta: 14,
};

/* export const fontFamily = {
  MetLifeCircular: {
    Normal:
      Platform.OS == "ios"
        ? "MetLifeCircular-Normal"
        : "MetLifeCircular-Normal",
    NormalItalic:
      Platform.OS == "ios"
        ? "MetLifeCircular-NormalItalic"
        : "MetLifeCircular-NormalItalic",
    Light:
      Platform.OS == "ios" ? "MetLifeCircular-Light" : "MetLifeCircular-Light",
    LightItalic:
      Platform.OS == "ios"
        ? "MetLifeCircular-LightItalic"
        : "MetLifeCircular-LightItalic",
    Medium:
      Platform.OS == "ios"
        ? "MetLifeCircular-Medium"
        : "MetLifeCircular-Medium",
    MediumItalic:
      Platform.OS == "ios"
        ? "MetLifeCircular-MediumItalic"
        : "MetLifeCircular-MediumItalic",
    Bold:
      Platform.OS == "ios" ? "MetLifeCircular-Bold" : "MetLifeCircular-Bold",
    BoldItalic:
      Platform.OS == "ios"
        ? "MetLifeCircular-BoldItalic"
        : "MetLifeCircular-BoldItalic",
  },
};
 */

export const fontFamily = {
  regular: "Inter-Regular",
  light: "Inter-Light",
  medium: "Inter-Medium",
  semiBold: "Inter-SemiBold",
  bold: "Inter-Bold",
  heavy: "Inter-ExtraBold",
};

export const fontFamily1 = {
  regular: Platform.OS == "android" ? "AirbnbCerealBook" : "AirbnbCerealBook",
  light: Platform.OS == "android" ? "AirbnbCerealLight" : "AirbnbCerealLight",
  medium:
    Platform.OS == "android" ? "AirbnbCerealMedium" : "AirbnbCerealMedium",
  semiBold: Platform.OS == "android" ? "AirbnbCerealBook" : "AirbnbCerealBook",
  bold: Platform.OS == "android" ? "AirbnbCerealBold" : "AirbnbCerealBold",
  heavy:
    Platform.OS == "android"
      ? "AirbnbCerealExtraBold"
      : "AirbnbCerealExtraBold",
  NotoSans: {
    Regular: Platform.OS == "ios" ? "NotoSans" : "NotoSans",
    Italic: Platform.OS == "ios" ? "NotoSans-Italic" : "NotoSans-Italic",
    Bold: Platform.OS == "ios" ? "NotoSans-Bold" : "NotoSans-Bold",
    BoldItalic:
      Platform.OS == "ios" ? "NotoSans-BoldItalic" : "NotoSans-BoldItalic",
    SemiBold: Platform.OS == "ios" ? "NotoSans-SemiBold" : "NotoSans-SemiBold",
    SemiBoldItalic:
      Platform.OS == "ios"
        ? "NotoSans-SemiBoldItalic"
        : "NotoSans-SemiBoldItalic",
  },
};
export const fontFamily2 = {
  regular: Platform.OS == "android" ? "Mont-Regular" : "Mont-Regular",
  light: Platform.OS == "android" ? "Mont-Light" : "Mont-Light",
  medium: Platform.OS == "android" ? "Arial" : "Arial",
  semiBold: Platform.OS == "android" ? "Mont-SemiBold" : "Mont-SemiBold",
  bold: Platform.OS == "android" ? "Mont-Bold" : "Mont-Bold",
  heavy: Platform.OS == "android" ? "Mont-Heavy" : "Mont-Heavy",
};
