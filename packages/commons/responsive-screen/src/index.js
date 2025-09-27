import {
  widthPercentageToDP,
  heightPercentageToDP,
} from "react-native-responsive-screen";
/* export const wp = (a) => {
  return widthPercentageToDP(a) * 1.2;
};
export const hp = (a) => {
  return heightPercentageToDP(a) * 1.2;
}; */
export const wp = (a) => {
  return widthPercentageToDP(a);
};
export const hp = (a) => {
  return heightPercentageToDP(a);
};
