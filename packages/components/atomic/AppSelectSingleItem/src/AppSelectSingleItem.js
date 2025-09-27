import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import { Tick } from "../assets";
import { styles } from "./AppSelectSingleItem.styles";
import { useEffect } from "react";
import InputComponent from "@classibazaarnepal-one/appinputcomponent/src";
/**
 * @function AppSelectSingleItem recieves props and returns jsx elements
 * @param {object} props
 * @returns {JSX.Element}
 */
const AppSelectSingleItem = ({
  data = [],
  onSelect,
  styleView,
  value,
  index,
  label,
  selected = undefined,
}) => {
  const [selectItems, setSelectItems] = useState(selected);
  const [text, settext] = useState("");

  useEffect(() => {
    setSelectItems(selected);
  }, [JSON.stringify(selected)]);
  return (
    <View style={assets.globalStyle.rowWrap}>
      {data.length > 12 ? (
        <>
          <InputComponent
            inputStyle={{ marginTop: 0 }}
            value={text}
            placeholder="Type Here...."
            onChangeText={(text) => {
              settext(text);
            }}
          />
          {data
            .filter((item) => {
              return (
                (text != "" &&
                  item?.label
                    ?.toString()
                    ?.toLowerCase()
                    .includes(text.toLowerCase().trim())) ||
                selectItems?.value == item?.value
              );
            })
            .map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setSelectItems(item);
                  onSelect(item);
                }}
                style={{
                  ...styles.selectView,
                  backgroundColor:
                    selectItems?.value == item?.value
                      ? "black"
                      : assets.inputBg,
                  ...styleView,
                }}
              >
                {selectItems?.value == item?.value && (
                  <Image
                    resizeMode="contain"
                    source={Tick}
                    style={styles.tickIcon}
                  />
                )}
                <Text
                  style={{
                    fontFamily: assets.fontFamily.regular,
                    fontSize: 14,
                    color:
                      selectItems?.value == item?.value ? "white" : "black",
                    textTransform: "capitalize",
                  }}
                >
                  {label ? item[label] : item}
                </Text>
              </TouchableOpacity>
            ))}
        </>
      ) : (
        data.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              setSelectItems(item);
              onSelect(item);
            }}
            style={{
              ...styles.selectView,
              backgroundColor:
                selectItems?.value == item?.value ? "black" : assets.inputBg,
              ...styleView,
            }}
          >
            {selectItems?.value == item?.value && (
              <Image
                resizeMode="contain"
                source={Tick}
                style={styles.tickIcon}
              />
            )}
            <Text
              style={{
                fontFamily: assets.fontFamily.regular,
                fontSize: 14,
                color: selectItems?.value == item?.value ? "white" : "black",
                textTransform: "capitalize",
              }}
            >
              {label ? item[label] : item}
            </Text>
          </TouchableOpacity>
        ))
      )}
    </View>
  );
};
AppSelectSingleItem.propTypes = {
  data: PropTypes.array,
  onSelect: PropTypes.func,
};
export default AppSelectSingleItem;
