import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import * as assets from "@classibazaarnepal-one/assets";
import { hp, wp } from "@classibazaarnepal-one/responsive-screen";
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from "react-native-popup-menu";
import CircleWithIcon from "@classibazaarnepal-one/circlewithicon";
import PropTypes from "prop-types";
import { styles } from "./AppMobileNumComponent.style";
import { DropDown, Info, Tick } from "../assets";
import { errorData } from "@classibazaarnepal-one/assets";
/**
 * @function MobileNumComponent recives props
 * @param {object} param0
 * @returns {JSX.Element}
 */
const MobileNumComponent = ({
  data = [],
  onSelect,
  selectedValue,
  title = "Phone Number",
  styleMenu,
  styleMenu2,
  styleMenu1,
  styleMenuTxt,
  styleMenuContainer,
  showTick = false,
  showIcon = false,
  onpressInfo = () => {},
  activeOpacity,
  isError = false,
  isLoading = false,
  isRequired = true,
  ...props
}) => {
  const [code, setCode] = useState({
    flagIcon: selectedValue.flagIcon,
    code: selectedValue.code,
  });
  return (
    <View>
      <Text style={styles.menuTitleTxt}>
        {title}
        {isRequired && <Text style={assets.globalTxt.redTxt}>*</Text>}
      </Text>

      <View
        style={[
          styles.menuContainer,
          { ...styleMenuContainer },
          isError && { borderColor: assets.errorData },
        ]}
      >
        <Menu>
          <MenuTrigger>
            <View style={[styles.styleMenu, { ...styleMenu }]}>
              <Image
                resizeMode="contain"
                source={code.flagIcon}
                style={[
                  assets.globalStyle.imageSize(wp(5)),
                  { marginLeft: wp(1) },
                ]}
              />
              <View style={{ width: wp(10) }}>
                <Text style={styles.styleMenuTxt}>+ {code.code}</Text>
              </View>
              <Image
                source={DropDown}
                resizeMode="contain"
                style={assets.globalStyle.imageSize(wp(4))}
              />
            </View>
          </MenuTrigger>

          <MenuOptions
            optionsContainerStyle={[styles.styleMenu1, { ...styleMenu1 }]}
          >
            <FlatList
              contentContainerStyle={{ paddingBottom: hp(2) }}
              data={data}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item, index }) => (
                <View>
                  <MenuOption
                    onSelect={() => {
                      setCode({
                        flagIcon: item.flagIcon,
                        code: item.code,
                      });
                      onSelect(item);
                    }}
                    key={index}
                  >
                    <View style={[styles.styleMenu2, { ...styleMenu2 }]}>
                      <Image
                        resizeMode="contain"
                        source={item.flagIcon}
                        style={assets.globalStyle.imageSize(wp(5))}
                      />
                      <Text style={[styles.styleMenuTxt1, { ...styleMenuTxt }]}>
                        {item.code}
                      </Text>
                    </View>
                  </MenuOption>
                </View>
              )}
            />
          </MenuOptions>
        </Menu>

        <View style={styles.menuBorder} />

        <TextInput
          placeholder="Enter phone number"
          keyboardType="phone-pad"
          style={styles.menuTxtInput}
          {...props}
        />
        {showIcon && (
          <View>
            {showTick ? (
              <View>
                <Image
                  resizeMode="contain"
                  source={assets.allImage.tickCircle}
                  style={{
                    ...assets.globalStyle.imageSize(wp(5.5)),
                  }}
                />
              </View>
            ) : (
              <TouchableOpacity
                onPress={onpressInfo}
                activeOpacity={activeOpacity}
              >
                {isLoading ? (
                  <ActivityIndicator size={"small"} />
                ) : (
                  <Image
                    resizeMode="contain"
                    source={Info}
                    style={{
                      tintColor: assets.red,
                      ...assets.globalStyle.imageSize(wp(5.5)),
                    }}
                  />
                )}
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
};
MobileNumComponent.propTypes = {
  data: PropTypes.array,
  onSelect: PropTypes.func,
  selectedValue: PropTypes.object,
  title: PropTypes.string,
  styleMenu: PropTypes.object,
  styleMenu2: PropTypes.object,
  styleMenu1: PropTypes.object,
  styleMenuTxt: PropTypes.object,
  styleMenuContainer: PropTypes.object,
  showTick: PropTypes.bool,
  showIcon: PropTypes.bool,
};

export default MobileNumComponent;
