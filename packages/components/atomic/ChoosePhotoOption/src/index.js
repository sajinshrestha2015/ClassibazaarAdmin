import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import * as assets from "@classibazaarnepal-one/assets";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import { camera, gallery } from "../assets";
const ChoosePhotoOption = ({
  text1 = "Take a Picture",
  text2 = "Select From Gallery",
  img1 = camera,
  img2 = gallery,
  modalVisible = false,
  setModalVisible = () => {},
  onPressCamera = () => {},
  onPressGallery = () => {},
  img1StyleContainer = {},
  img2StyleContainer = {},
}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(false);
      }}
    >
      <View
        activeOpacity={1}
        onPress={() => setModalVisible(false)}
        style={styles.styleModal}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
          style={styles.styleModal1}
        ></TouchableOpacity>
        <View style={styles.styleModal2}>
          <TouchableOpacity
            onPress={onPressCamera}
            style={assets.globalStyle.itemInRow}
          >
            <View style={styles.styleModal3}>
              <Image
                resizeMode="contain"
                source={img1}
                style={{
                  ...assets.globalStyle.imageSize(wp(6)),
                  ...img1StyleContainer,
                }}
              />
            </View>
            <Text style={assets.globalTxt.regularFont()}>{text1}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onPressGallery}
            style={[assets.globalStyle.itemInRow, { marginTop: hp(3) }]}
          >
            <View
              style={[styles.styleModal3, { backgroundColor: assets.theme }]}
            >
              <Image
                resizeMode="contain"
                source={img2}
                style={{ ...styles.styleImg1, ...img2StyleContainer }}
              />
            </View>
            <Text style={assets.globalTxt.regularFont()}>{text2}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ChoosePhotoOption;

const styles = StyleSheet.create({
  styleHeader: {
    paddingHorizontal: wp(4),
    paddingTop: hp(2),
    paddingBottom: hp(2),
    ...assets.globalStyle.bottomBorder,
  },
  styleTxtH: {
    fontFamily: assets.fontFamily.regular,
    fontSize: wp(3.4),
    color: assets.blue,
  },
  iconH: { ...assets.globalStyle.imageSize(wp(4)), marginHorizontal: wp(2) },
  container: { width: wp(70), flexDirection: "row", flexWrap: "wrap" },
  viewC: {
    paddingHorizontal: wp(4),
    borderRadius: wp(6),
    paddingVertical: hp(1),
    backgroundColor: assets.theme,
  },
  txtC: {
    color: "white",
    ...assets.globalTxt.regularFont(wp(3.4)),
  },
  container1: { paddingVertical: hp(2.5), backgroundColor: "white" },

  styleB: { flex: 1, justifyContent: "flex-end" },
  styleB1: {
    paddingHorizontal: wp(6),
    backgroundColor: "white",
    ...assets.globalStyle.spaceRowItem,
    paddingVertical: hp(2),
    height: hp(10),
  },
  styleBtn: {
    width: wp(42),
    backgroundColor: assets.secondaryInputBg,
  },
  styleBtn1: { width: wp(42) },
  btnTxt: { color: assets.neutral },
  styleTxt1: {
    ...assets.globalTxt.boldFont(wp(3.8)),
    marginTop: hp(2.5),
  },
  container5: { flexDirection: "row", marginTop: hp(2) },
  styleImg: {
    ...assets.globalStyle.imageSize(wp(25)),
    borderRadius: wp(2),
  },
  imgView: {
    ...assets.globalStyle.imageSize(wp(25)),
    borderRadius: wp(2),
    marginLeft: wp(4),
    borderWidth: 1,
    borderStyle: "dashed",
    overflow: "hidden",
    borderColor: assets.neutral,
  },
  styleIcon1: {
    ...assets.globalStyle.imageSize(wp(6)),
    tintColor: assets.neutral,
    alignSelf: "center",
    marginTop: hp(4),
  },
  styleModal: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  styleModal1: {
    flex: 1,
  },
  styleModal2: {
    backgroundColor: "white",
    marginTop: hp(1.5),
    minHeight: hp(20),
    width: wp(100),
    borderTopRightRadius: wp(8),
    borderTopLeftRadius: wp(8),
    paddingVertical: hp(3),
    paddingHorizontal: wp(6),
  },
  styleModal3: {
    ...assets.globalStyle.imageSize(wp(11)),
    borderRadius: wp(2),
    marginRight: wp(3),
    backgroundColor: "black",
    ...assets.globalStyle.itemInCenter,
  },
  styleImg1: { ...assets.globalStyle.imageSize(wp(6)), tintColor: "white" },
  margin: { paddingHorizontal: wp(4), marginTop: hp(2) },
});
