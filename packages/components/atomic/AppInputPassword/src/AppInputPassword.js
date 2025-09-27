import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import React, { useState } from "react";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import PropTypes from "prop-types";
import { styles } from "./AppInputPassword.styles";
import { Hide, Show } from "../assets";
/**
 * @function InputPassword that receives props and returns jsx element
 * @param {object} props
 * @returns {JSX.Element}
 */
const InputPassword = ({
  title,
  showTitle = true,
  isRequired = false,
  txtStyle,
  styleView,
  styleInput,
  ...props
}) => {
  const [showPw, setShowPw] = useState(true);

  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: assets.fontFamily.medium,
            fontSize: wp(3.8),
            marginTop: hp(2),
            ...txtStyle,
          }}
        >
          {title}
          {isRequired && <Text style={{ color: "red" }}>*</Text>}
        </Text>
      )}

      <View style={[styles.inputView, styleView]}>
        <TextInput
          secureTextEntry={showPw}
          style={[styles.inputView1, styleInput]}
          {...props}
        />
        <TouchableOpacity onPress={() => setShowPw(!showPw)}>
          <Image
            resizeMode="contain"
            source={showPw ? Show : Hide}
            style={styles.styleImg1}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
InputPassword.propTypes = {
  title: PropTypes.string,
  showTitle: PropTypes.bool,
  isRequired: PropTypes.bool,
  txtStyle: PropTypes.object,
  styleView: PropTypes.object,
  styleInput: PropTypes.object,
  props: PropTypes.any,
};

export default InputPassword;
