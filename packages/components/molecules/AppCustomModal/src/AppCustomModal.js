import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
} from "react-native";
import React, { Children } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import CustomButton from "@classibazaarnepal-one/appbutton";
import * as assets from "@classibazaarnepal-one/assets";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import PropTypes from "prop-types";
/**
 *@function AppCustomModal Generic AppCustomModal is used to receives props
 * @param {object} props
 * @returns {JSX.Element}
 */
const AppCustomModal = ({
  showModal,
  backHandler,
  children,
  onPressView,
  styleMain,
  loading = false,
  styleWhiteBg,
  showBtn = false,
  onPressReset,
  onPressApply,
  styleApplyBtn,
  theme = assets.theme,
  ...props
}) => {
  return (
    <View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={showModal}
        onRequestClose={backHandler}
        {...props}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={onPressView}
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "flex-end",
            ...styleMain,
          }}
        >
          <KeyboardAwareScrollView
            contentContainerStyle={{
              flexGrow: 1,
              backgroundColor: "rgba(0,0,0,0.5)",
              justifyContent: "flex-end",
              ...styleMain,
            }}
          >
            <TouchableOpacity
              activeOpacity={1}
              style={{
                backgroundColor: "white",
                borderTopLeftRadius: wp(8),
                borderTopRightRadius: wp(8),
                minHeight: hp(25),
                maxHeight: hp(80),
                // paddingVertical: hp(3),
                paddingHorizontal: wp(4),
                paddingBottom: hp(3),
                paddingTop: hp(1),
                ...styleWhiteBg,
              }}
            >
              <View>{children}</View>

              {showBtn && (
                <View style={assets.globalStyle.spaceMarginT}>
                  <CustomButton
                    disabled={loading}
                    onPress={onPressReset}
                    text="Reset"
                    styleBtn={styles.resetBtn}
                    btnTxt={{ fontSize: wp(3.8), color: theme }}
                  />
                  <CustomButton
                    disabled={loading}
                    onPress={onPressApply}
                    text="Apply"
                    styleBtn={{
                      width: wp(44),
                      backgroundColor: theme,
                      ...styleApplyBtn,
                    }}
                  />
                </View>
              )}
            </TouchableOpacity>
          </KeyboardAwareScrollView>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};
AppCustomModal.propTypes = {
  showModal: PropTypes.bool,
  backHandler: PropTypes.func,
  children: PropTypes.any,
  onPressView: PropTypes.func,
  styleMain: PropTypes.object,
  styleWhiteBg: PropTypes.object,
  showBtn: PropTypes.bool,
  onPressReset: PropTypes.func,
  onPressApply: PropTypes.func,
  styleApplyBtn: PropTypes.object,
  props: PropTypes.any,
};
export default AppCustomModal;

const styles = StyleSheet.create({
  resetBtn: {
    width: wp(44),
    height: hp(6),
    backgroundColor: "white",
  },
  applyBtn: { width: wp(44), height: hp(6) },
  resetBtnTxt: { fontSize: wp(3.8) },
});
