import React, { useState } from "react";
import { StyleSheet, Text, View, Image, FlatList } from "react-native";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from "react-native-popup-menu";
import { styles } from "./AppMenuPopup.styles";
import PropTypes from "prop-types";
import { Down } from "../assets";
/**
 * @function MenuPopup a component used to  make dropdowns and takes some props and return jsx elements
 * @param {object} props
 * @returns {JSX.Element}
 */
const MenuPopup = ({
  data = [],
  onSelect,
  selectedValue,
  title,
  styleView,
  styleTxt,
  styleMenu2,
  styleMenu1,
  styleMenuTxt,
  showTitle = true,
  icon = Down,
  isRequired = false,
  styleTitle = {},
  isError = false,
}) => {
  return (
    <View>
      {showTitle && (
        <Text style={{ ...styles.styleTxt, ...styleTitle }}>
          {title} {isRequired && <Text style={{ color: "red" }}>*</Text>}
        </Text>
      )}
      <Menu>
        <MenuTrigger>
          <View
            style={[
              styles.styleMenu,
              isError && { borderColor: assets.red },
              { ...styleView },
            ]}
          >
            <View style={assets.globalStyle.itemInRow}>
              <Text style={[styles.styleMenuTxt, { ...styleTxt }]}>
                {selectedValue}
              </Text>
            </View>
            <Image
              resizeMode="contain"
              source={icon}
              style={styles.styleMenuImg1}
            />
          </View>
        </MenuTrigger>
        <MenuOptions
          optionsContainerStyle={[styles.styleMenu1, { ...styleMenu1 }]}
        >
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: hp(2) }}
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item, index }) => (
              <View>
                <MenuOption onSelect={() => onSelect(item)} key={index}>
                  <View style={[styles.styleMenu2, { ...styleMenu2 }]}>
                    <Text style={[styles.styleMenuTxt2, { ...styleMenuTxt }]}>
                      {item}
                    </Text>
                  </View>
                </MenuOption>
              </View>
            )}
          />
        </MenuOptions>
      </Menu>
    </View>
  );
};
MenuPopup.propTypes = {
  data: PropTypes.array,
  onSelect: PropTypes.func,
  selectedValue: PropTypes.string,
  title: PropTypes.string,
  styleView: PropTypes.object,
  styleTxt: PropTypes.object,
  styleMenu2: PropTypes.object,
  styleMenu1: PropTypes.object,
  styleMenuTxt: PropTypes.object,
  showTitle: PropTypes.bool,
  icon: PropTypes.string,
  isRequired: PropTypes.bool,
};
export default MenuPopup;
