import { View, ImageBackground } from "react-native";
import React, { useState } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";
import PropTypes from "prop-types";
import ImageWithLoading from "@classibazaarnepal-one/appimagewithloading";
import CircleWithIcon from "@classibazaarnepal-one/circlewithicon";
import { Heart1, Heart } from "../assets";

import { styles } from "./ImageWithWishliststyle";
/**
 * @function ImageWithWishlist  takes props
 * @param {object} props
 * @returns {JSX.Element}
 */
const ImageWithWishlist = ({ styleImg, onPresswishlist = () => {} }) => {
  const [isFav, setIsFav] = useState(false);

  return (
    <ImageBackground
      borderRadius={wp(3)}
      source={assets.allImage.img1}
      style={[styles.styleImg, styleImg]}
    >
      <View style={styles.circleView}>
        <CircleWithIcon
          onPress={() => {
            onPresswishlist();
            setIsFav(!isFav);
          }}
          styleView={assets.globalStyle.circlePanelAtWidth(wp(8))}
          styleIcon={{
            ...assets.globalStyle.imageSize(wp(4.8)),
            tintColor: isFav ? assets.red : "black",
          }}
          icon={isFav ? Heart : Heart1}
        />
      </View>
    </ImageBackground>
  );
};
ImageWithWishlist.propTypes = {
  item: PropTypes.object,
  onpressDetails: PropTypes.func,
};
export default ImageWithWishlist;
