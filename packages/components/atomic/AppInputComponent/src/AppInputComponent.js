import { StyleSheet, Text, View, TextInput } from "react-native";
import React from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import { red } from "@classibazaarnepal-one/assets";
/**
 * @function InputComponent receives props and return a jsx element
 * @param {object} props
 * @returns {JSX.Element}
 */
const InputComponent = ({
  title,
  isSecure = false,
  showTitle = true,
  isEditable,
  placeholderColor = assets.neutral,
  placeholder,
  isRequired = false,
  txtStyle,
  inputStyle,
  isError = false,
  ...props
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: assets.fontFamily.medium,
            fontSize: wp(3.8),
            marginTop: hp(2),
            color: "black",
            ...txtStyle,
          }}
        >
          {title}
          {isRequired && <Text style={{ color: "red" }}>*</Text>}
        </Text>
      )}

      <TextInput
        multiline={false}
        editable={isEditable}
        secureTextEntry={isSecure}
        placeholderTextColor={placeholderColor}
        placeholder={placeholder}
        style={[
          {
            ...assets.globalStyle.txtInputStyle,
            marginTop: hp(1),
            fontFamily: assets.fontFamily.regular,
            fontSize: wp(3.4),
            ...inputStyle,
          },
          isError && { borderColor: assets.errorData },
        ]}
        {...props}
      />
    </View>
  );
};
InputComponent.propTypes = {
  title: PropTypes.string,
  isSecure: PropTypes.bool,
  showTitle: PropTypes.bool,
  isEditable: PropTypes.bool,
  placeholderColor: PropTypes.string,
  placeholder: PropTypes.string,
  isRequired: PropTypes.bool,
  txtStyle: PropTypes.object,
  inputStyle: PropTypes.object,
  props: PropTypes.any,
};
export default InputComponent;
