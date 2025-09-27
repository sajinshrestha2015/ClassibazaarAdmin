import React from "react";
import { View, TextInput } from "react-native";
import { style } from "./AppOtpCodeInput.styles";
import PropTypes from "prop-types";

/**
 * @function OtpCodeInput recieves props and return jsx element
 * @param {object} props
 * @returns {JSX.Element}
 */
const OtpCodeInput = ({
  inputRef,
  onChangeText,
  onSubmitEditing,
  keyPress,
  styleInput,
  ...props
}) => {
  return (
    <View style={style.container}>
      <TextInput
        onKeyPress={keyPress}
        onSubmitEditing={onSubmitEditing}
        selectTextOnFocus
        ref={inputRef}
        keyboardType="decimal-pad"
        maxLength={1}
        style={[style.txtInputStyle, { ...styleInput }]}
        onChangeText={onChangeText}
        {...props}
      />
    </View>
  );
};
OtpCodeInput.propTypes = {
  inputRef: PropTypes.object,
  onChangeText: PropTypes.func,
  onSubmitEditing: PropTypes.func,
  keyPress: PropTypes.func,
  styleInput: PropTypes.object,
  props: PropTypes.any,
};
export default OtpCodeInput;
