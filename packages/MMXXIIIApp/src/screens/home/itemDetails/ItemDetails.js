import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  RefreshControl,
  Share,
  Linking,
  BackHandler,
  Alert,
} from "react-native";
import React, { useState, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import * as assets from "@classibazaarnepal-one/assets";

import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { isArray, isEmpty } from "lodash";
import { useFocusEffect } from "@react-navigation/native";
import moment from "moment";
import SwiperComponent from "@classibazaarnepal-one/swiper-component";
import CategoryDetailDescription from "@classibazaarnepal-one/categorydetaildescription/src";
import CategoryDetailProfile from "@classibazaarnepal-one/categorydetailprofile/src";
import DetailsData from "@classibazaarnepal-one/detailsdata";
import Separator from "@classibazaarnepal-one/separator/src";
import SelectFav from "@classibazaarnepal-one/selectfav/src";
import BottomComponent from "@classibazaarnepal-one/bottomcomponent";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import CircleWithIcon from "@classibazaarnepal-one/appcirclewithicon/src";
import HeaderDetail from "@classibazaarnepal-one/headerdetail";

const ItemDetails = ({ navigation, route }) => {
  console.log(route.params);
  const { item } = route.params;
  const actions = useDispatch();
  const store = useSelector((state) => {
    return {
      adsDetail: state.adsDetail,
    };
  });
  const [loading, setLoading] = useState(false);
  const [productDetail, setProductDetail] = useState({
    post_id: "",
    price: "0",
    to_price: "0",
    price_type: "1",
    sale_by: "0",
    ad_condition: "0",
    ad_year: "0",
    ad_color: "0",
    offer_type: "offering",
    title: "",
    urgent: "0",
    description: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    address2: null,
    suburb: "",
    post_code: "",
    region_id: "1",
    state_id: "7",
    posted_by: "",
    posted_date: "",
    updated_date: "",
    form_id: "",
    make_id: null,
    model_id: null,
    transmission: "0",
    body_type: "0",
    cc: null,
    bike_type: null,
    registered: "0",
    distance: null,
    featured: "1",
    spoted: "0",
    logo: "0",
    logo_pic: "",
    logo_thumb: "",
    start_date: "",
    end_date: "",
    job_type: "0",
    salary_type: "",
    no_room: null,
    area: null,
    house_area: null,
    view_count: "6",
    status: "1",
    to_date: "",
    urgent_to_date: null,
    spot_to_date: null,
    logo_to_date: null,
    duration: "20",
    property_category: null,
    property_type: null,
    show_phone_number: "1",
    ad_address: "",
    is_completed: null,
    room_type: "",
    length_of_stay: "0",
    deleted_at: null,
    property_condition: null,
    security_bound: null,
    is_studio: null,
    parking_type: null,
    no_of_car_space: null,
    show_price: "Yes",
    price_text: "",
    sell_type: "",
    no_of_bathroom: "0",
    property_region_id: null,
    ad_status: "1",
    product_code: null,
    product_tags: null,
    shipping_method: null,
    shipping_price: null,
    checksum: null,
    eagle_post_id: null,
    latitude: -33.8688197,
    longitude: 151.2092955,
    property_unit: null,
    property_house_number: null,
    property_street_name: null,
    property_suburb: null,
    property_state: null,
    property_postcode: null,
    display_address: "",
    price_type2: "m",
    worker_runed_at: null,
    forms_id: "",
    forms_status: "1",
    forms_added: "",
    forms_modified: "",
    cat1: "",
    cat2: "",
    cat3: "",
    cat4: "0",
    is_offer: "1",
    cat_id: "",
    parent_id: "",
    cat_name: "",
    slug: "",
    has_make: "0",
    cat_image: "",
    cat_thumb: "",
    cat_icon: "",
    cat_order: "100",
    added_date: "",
    added_by: "1",
    site_title: null,
    meta_desc: null,
    meta_keyword: null,
    userid: "",
    user_email: "",
    user_password: "",
    user_mobile: "",
    username: "",
    code: "",
    referral_code: "",
    is_code_used: "1",
    deleted: "0",
    daily_mail: null,
    id: "",
    user_id: "",
    gender: "",
    company_name: null,
    first_name: "",
    last_name: "",
    contact_number: "",
    mobile_number: null,
    email_address: "",
    street_address: null,
    state: null,
    postcode: null,
    country: null,
    thumbnail: null,
    image: "",
    total_credits: "0",
    total_agent_enquiry_2_credits: "0",
    has_coupon_used: "0",
    receive_sms: "0",
    join_date: "",
    modified_date: "",
    personal_info: null,
    resume_link: null,
    company_logo: null,
    company_logo_thumb: null,
    company_color: "",
    eagle_id: null,
    abn: null,
    agent_color: null,
    banner_image: null,
    banner_thumbnail: null,
    state_name: "",
    short_name: "",
    is_realestate_default: "0",
    is_deal_default: "0",
    realestate_notification_sent_at: "",
    deal_notification_sent_at: "",
    no_of_seen: 1,
    location: "",
    images: [
      {
        image_id: "8433",
        post_id: "2658",
        image_name: "",
        thumbnail: "",
        featured: "1",
        status: "1",
        user_id: "3574",
        image_order: "1",
        image_type: "Image",
        orinal_img: "",
      },
    ],
    post_owner: {
      userid: "",
      username: "",
      user_mobile: "",
      user_email: "",
      gender: "",
      first_name: "",
      last_name: "",
      image: "",
      thumbnail: "",
      join_date: "",
      company_logo: "",
      company_logo_thumb: "",
      company_name: null,
    },
    spotlight: "0",
    posted_at: "",
    ads_data: [],
    post_features: [],
    web_url: "",
    categories: [],
    url: "",
    inspection_times: [],
    is_show_callendar: false,
    user_setting: {
      setting_id: "3551",
      user_id: "3574",
      profile_photo: "1",
      monthly_newsletter: "1",
      email_notification_offer: "1",
      email_alert_new_listing: "1",
      enable_offer: "1",
      push_notification: "1",
      property_updates: "0",
      sale_result: "0",
    },
    wishlists: [],
    pdfs: [],
    agents: [],
    medias: [],
    reviews: null,
    is_wishlist: false,
  });
  // const { item } = route.params;

  const detailsDatas = [
    {
      label: "Offer Type",
      value: "Offering",
    },
    {
      label: "Ad Status",
      value: "1",
    },
    {
      label: "Price Type",
      value: "Fixes",
    },
    {
      label: "To Ad Price",
      value: "0",
    },
    {
      label: "Pet Offered By",
      value: "Owner",
    },
    {
      label: "Search location",
      value: "NSW,Dawes Point,2000",
    },
  ];
  const getProductDetail = () => {
    setLoading(true);
    AllActions(actions, {
      payload: null,
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
        method: "get",
        endPoint: `/v3/ads_detail/${item.post_id}`,
        types: createRequestTypes("GET_PRODUCT_DETAIL"),
        bearerToken: false,
        onSuccess: (response) => {
          setLoading(false);
          setProductDetail(response.data);
        },
        onFailure: () => {
          setLoading(false);
        },
        contentType: CONTENT_TYPE.JSON,
      },
    });
  };
  useEffect(() => {
    getProductDetail();
  }, []);
  return (
    <View style={assets.globalStyle.globalBg}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp(10) }}
      >
        <HeaderDetail
          onPressLeft={() => navigation.goBack()}
          onPressRight={async () => {
            await Share.share({
              message: productDetail?.url + "\nShare Classibazaar Nepal Ad.",
            });
          }}
        />
        {!loading && (
          <>
            <SwiperComponent
              imgArr={productDetail.images}
              onpressLeft={() => navigation.goBack()}
              imageName="image_name"
              shareLink={productDetail.url}
            />

            <View style={styles.container}>
              <View style={styles.container1}>
                <View style={styles.container2}>
                  <Text style={assets.globalTxt.titleTxt}>
                    {productDetail.title}
                  </Text>
                </View>
                <SelectFav />
              </View>
              <CategoryDetailProfile
                source={
                  isEmpty(productDetail.post_owner.image)
                    ? assets.allImage.classibazaarIcon
                    : { uri: productDetail.post_owner.image }
                }
                name={`${productDetail.post_owner.first_name} ${productDetail.post_owner.last_name}`}
                location={productDetail.address}
                memberSince={moment(
                  productDetail.post_owner.join_date,
                  "YYYY-MM-DD"
                ).format("ll")}
              />
            </View>

            <View style={assets.globalStyle.gap} />
            <CategoryDetailDescription details={productDetail.description} />
            <View style={assets.globalStyle.gap} />
            <View style={styles.container}>
              <Text style={assets.globalTxt.titleTxt}>Details</Text>
              <Separator />
              {productDetail.post_features.map((item, index) => (
                <DetailsData label={item.title} value={item.value} />
              ))}
            </View>
          </>
        )}
      </ScrollView>
      <View style={styles.styleB}>
        <BottomComponent
          onPressOffer={() =>
            navigation.navigate("Offer", {
              productDetail,
            })
          }
          onPressCall={() =>
            Linking.openURL(`tel:${productDetail.post_owner.user_mobile}`)
          }
          onPressContact={() =>
            navigation.navigate("Contact", {
              productDetail,
            })
          }
        />
      </View>
    </View>
  );
};

export default ItemDetails;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
  },
  container1: {
    flexDirection: "row",
    justifyContent: "space-between",
    ...assets.globalStyle.bottomBorder,
    paddingBottom: hp(1),
  },
  container2: { width: wp(70) },
  styleIcon: {
    tintColor: assets.theme,
    ...assets.globalStyle.imageSize(wp(4.5)),
    marginRight: wp(2),
  },
  styleB: { flex: 1, justifyContent: "flex-end" },
});
