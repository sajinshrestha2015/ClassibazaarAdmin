import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Keyboard,
  Modal,
  Platform,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import { wp, hp } from "@classibazaarnepal-one/responsive-screen";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import * as assets from "@classibazaarnepal-one/assets";
import ImageWithLoading from "@classibazaarnepal-one/appimagewithloading";
import MobileNumComponent from "@classibazaarnepal-one/appmobilenumcomponent";
import ViewWithIcon from "@classibazaarnepal-one/appviewwithicon";
import CustomButton from "@classibazaarnepal-one/appbutton";
import InputWithVerify from "@classibazaarnepal-one/appinputwithverify";
import HeaderTop from "@classibazaarnepal-one/appheadertop";
import ChoosePhotoOption from "@classibazaarnepal-one/choosephotooption";
import { useDispatch, useSelector } from "react-redux";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
import {
  CONTENT_TYPE,
  createRequestTypes,
} from "@classibazaarnepal-one/react-api";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import VerifyPhonePopup from "@classibazaarnepal-one/verifyphonepopup";
import { PERMISSIONS, request } from "react-native-permissions";
import InputComponent from "@classibazaarnepal-one/appinputcomponent/src";
import { isEmpty, isMobilePhone } from "class-validator";
import {
  removeFirstCharIfItIsZero,
  validationError,
} from "@classibazaarnepal-one/helperfunctons";
import { authTypes } from "@classibazaarnepal-one/auth/src";
const countryCodes = [
  {
    flagIcon: assets.allImage.flag,
    code: "61",
  },
];
let options = {
  storageOptions: {
    path: "images",
    mediaType: "photo",
  },
  includeBase64: true,
};
const EditUserProfile = ({ navigation }) => {
  const dispatch = useDispatch();
  const store = useSelector((state) => {
    return {
      auth: state.auth,
    };
  });
  const { profile } = store.auth;
  const [modalVisible, setModalVisible] = useState("");
  const [btnVisible, setBtnVisible] = useState(true);
  const [loading, setLoading] = useState(false);
  const [numCode, setNumCode] = useState({
    flagIcon: assets.allImage.flag,
    code: "61",
  });
  const [selectGender, setSelectGender] = useState(
    profile?.gender?.toLowerCase() === "male" ? 0 : 1
  );

  const [verifyPhone, setVerifyPhone] = useState(false);
  const [dateShow, setDateShow] = useState(false);
  const [visible, setVisible] = useState(false);
  const [imageUri, setImageUri] = useState(profile?.image);
  const [selectedDate, setSelectedDate] = useState("");
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [verfiyLoading, setVerfiyLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: profile?.first_name,
    last_name: profile?.last_name,
    email: profile?.user_email,
    mobile: profile?.user_mobile,
    address: profile?.street_address,
    gender: profile?.gender === "" ? "Male" : profile?.gender,
  });
  const [errorData, setErrorData] = useState({
    first_name: false,
    last_name: false,
    email: false,
    mobile: false,
    address: false,
    gender: false,
  });
  const uploadPhoto = (response) => {
    console.log(response.assets, "asssets");
    let newFile = {
      ...response.assets[0],
      name: response.assets[0].fileName,
    };

    const formdata = new FormData();

    console.log("fileaw", newFile);
    formdata.append("files", newFile);
    console.log(formdata, "formData");
    setModalVisible(false);
    setLoadingUpload(true);
    AllActions(dispatch, {
      payload: formdata,
      options: {
        baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
        method: "post",
        endPoint: "/v3/upload_image",
        types: authTypes.UPLOAD_PROFILE,
        bearerToken: false,
        onSuccess: (response) => {
          setLoadingUpload(false);
          setImageUri(response?.data?.source?.image_name);
        },
        onFailure: (data) => {
          setLoadingUpload(false);
        },
        contentType: CONTENT_TYPE.FORM_DATA,
      },
    });
  };
  const _Camera = () => {
    uploadImage(true, (data) => {
      uploadPhoto(data);
    });
  };
  const chooseFromGallery = () => {
    uploadImage(false, (data) => {
      uploadPhoto(data);
    });
  };

  const uploadImage = async (
    camera = false,
    setData = (data) => console.log("Data"),
    crop = false
  ) => {
    const status = await request(
      Platform.OS === "ios"
        ? PERMISSIONS.IOS.CAMERA
        : PERMISSIONS.ANDROID.CAMERA
    );
    const picker = camera ? launchCamera : launchImageLibrary;

    picker({
      mediaType: "photo",
      includeBase64: true,
      quality: 0.2,

      // cropping: crop == false ? false : true,
      // width: crop?.width,
      // height: crop?.height,
    })
      .then((data) => {
        console.log("Image data", data);
        if (crop == false) {
          if (typeof data.assets[0].base64 == "undefined") {
            throw new Error("Invalid Image: Base64 could not be created");
          } else {
            setData(data);
          }
        } else {
          const pathSplit = data.path.split("/");
          setData({
            assets: [
              {
                ...data,
                base64: data.data,
                fileName: pathSplit.pop(),
                fileSize: data.size,
                height: data.height,
                type: data.mime,
                uri: data.path,
                width: data.width,
              },
            ],
          });
        }
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setBtnVisible(false); // or some other action
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setBtnVisible(true); // or some other action
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  return (
    <View style={assets.globalStyle.globalBg}>
      <HeaderTop
        onpressBack={() => navigation.goBack(null)}
        title="Edit Profile"
        rightIcon={assets.allImage.Edit}
        styleView={styles.styleH}
        rightTxt="Discard"
        styleRightTxt={{ color: assets.red }}
      />

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(10),
        }}
      >
        <View style={styles.header}>
          <View style={styles.imgView}>
            <ImageWithLoading
              resizeMode="contain"
              source={imageUri ? { uri: imageUri } : assets.allImage.umbCircle}
              style={assets.globalStyle.circlePanelAtWidth(wp(28))}
            />
            <TouchableOpacity
              onPress={() => setModalVisible(true)}
              style={styles.imgView1}
            >
              {loadingUpload ? (
                <ActivityIndicator size={"small"} />
              ) : (
                <Image
                  resizeMode="contain"
                  source={assets.allImage.cam1}
                  style={[
                    assets.globalStyle.imageSize(wp(4.5)),
                    { tintColor: "white" },
                  ]}
                />
              )}
            </TouchableOpacity>
          </View>
        </View>
        <View style={assets.globalStyle.marginH}>
          <InputComponent
            title="First Name"
            isRequired={true}
            placeholder="Enter your first name"
            value={formData.first_name}
            isError={errorData.first_name}
            onChangeText={(first_name) => {
              setFormData({
                ...formData,
                first_name,
              });
              setErrorData({
                ...errorData,
                first_name: false,
              });
            }}
            onBlur={() => {
              setErrorData({
                ...errorData,
                first_name: isEmpty(formData.first_name),
              });
            }}
          />
          <InputComponent
            title="Last Name"
            isRequired={true}
            placeholder="Enter your last name"
            value={formData.last_name}
            isError={errorData.last_name}
            onChangeText={(last_name) => {
              setFormData({
                ...formData,
                last_name,
              });
              setErrorData({
                ...errorData,
                last_name: false,
              });
            }}
            onBlur={() => {
              setErrorData({
                ...errorData,
                last_name: isEmpty(formData.last_name),
              });
            }}
          />
          <InputWithVerify
            keyboardType="email-address"
            title="Email Address"
            placeholder="abc@gmail.com"
            value={formData.email}
            isEditable={false}
            isRequired={true}
            styleView={styles.padding1}
          />

          <MobileNumComponent
            onpressInfo={() => setVerifyPhone(true)}
            showIcon={isMobilePhone(
              numCode.code + removeFirstCharIfItIsZero(formData.mobile),
              "en-AU"
            )}
            showTick={
              removeFirstCharIfItIsZero(formData.mobile) ===
                removeFirstCharIfItIsZero(profile?.user_mobile) &&
              profile?.mobile_verified == "1"
            }
            data={countryCodes}
            selectedValue={numCode}
            isError={errorData.mobile}
            isLoading={verfiyLoading}
            onSelect={(item) => {
              setNumCode({
                flagIcon: item.flagIcon,
                code: item.code,
              });
            }}
            onChangeText={(text) => {
              setFormData({
                ...formData,
                mobile: text,
              });
              setErrorData({ ...errorData, mobile: false });
            }}
            onBlur={() => {
              setErrorData({
                ...errorData,
                mobile: !isMobilePhone(
                  numCode.code + removeFirstCharIfItIsZero(formData.mobile),
                  "en-AU"
                ),
              });
            }}
            placeholderTextColor={assets.neutralTxt}
            value={formData.mobile}
          />

          <ViewWithIcon
            onPress={() => setVisible(true)}
            title="Location"
            icon={assets.allImage.location}
            txt={
              formData.address !== "" && formData.address
                ? formData.address
                : "Select Location"
            }
            styleTxt={
              formData.address !== "" && formData.address && { color: "black" }
            }
            styleView={styles.padding}
          />

          {/* <ViewWithIcon
            title="Date of Birth"
            txt="DD - MM - YYYY"
            icon={assets.allImage.calendar}
            showTxt1={true}
            txt1="(Optional)"
            onPress={() => setDateShow(true)}
            styleView={styles.padding}
          /> */}

          <Text style={styles.txtG}>Gender</Text>
          <View style={assets.globalStyle.itemInRow}>
            {["Male", "Female"].map((item, index) => (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setFormData({
                    ...formData,
                    gender: index === 0 ? "Male" : "Female",
                  });
                  setSelectGender(index);
                }}
                key={index}
                style={styles.styleG}
              >
                <View
                  style={{
                    backgroundColor:
                      selectGender === index ? assets.theme : "white",
                    ...styles.styleG1,
                  }}
                >
                  {selectGender === index && <View style={styles.styleG2} />}
                </View>
                <Text
                  style={{
                    ...styles.txtG1,

                    color: selectGender === index ? assets.theme : "#000",
                  }}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={assets.globalStyle.itemInBottom}>
          <CustomButton
            isLoading={loading}
            onPress={() => {
              let errors = {
                ...errorData,
                first_name: isEmpty(formData.first_name),
                last_name: isEmpty(formData.last_name),
                mobile: !isMobilePhone(
                  numCode.code + removeFirstCharIfItIsZero(formData.mobile),
                  "en-AU"
                ),
              };
              setErrorData(errors);
              if (Object.values(errors).includes(true)) {
                validationError(errors);
                return;
              }
              setLoading(true);
              AllActions(dispatch, {
                payload: formData,
                options: {
                  baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
                  method: "post",
                  endPoint: "/v3/profile_new",
                  types: createRequestTypes("UPDATE_PROFILE"),
                  bearerToken: false,
                  onSuccess: (data) => {
                    navigation.navigate("UserProfile");
                    setLoading(false);
                  },
                  onFailure: (data) => {
                    setLoading(false);
                  },
                  contentType: CONTENT_TYPE.JSON,
                },
              });
            }}
            isRectangle
            text="Save"
          />
        </View>
      )}

      {modalVisible && (
        <ChoosePhotoOption
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          onPressCamera={_Camera}
          onPressGallery={chooseFromGallery}
        />
      )}

      {verifyPhone && (
        <VerifyPhonePopup
          verifyPhone={verifyPhone}
          setVerifyPhone={setVerifyPhone}
          number={formData.mobile}
          onPress={() => {
            setVerifyPhone(false);
            setVerfiyLoading(true);
            AllActions(dispatch, {
              payload: { mobile_number: formData.mobile },
              options: {
                baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
                method: "post",
                endPoint: "/v3/verify_mobile",
                types: createRequestTypes("VERIFY_MOBILE"),
                bearerToken: false,
                onSuccess: (data) => {
                  setVerfiyLoading(false);

                  navigation.navigate("VerifyPhoneOtp", {
                    mobile: formData.mobile,
                  });
                },
                onFailure: (data) => {
                  setVerfiyLoading(false);
                },
                contentType: CONTENT_TYPE.JSON,
              },
            });
          }}
        />
      )}
    </View>
  );
};

export default EditUserProfile;

const styles = StyleSheet.create({
  styleH: { borderBottomWidth: 1 },
  header: { alignItems: "center", marginBottom: hp(2) },
  imgView1: {
    backgroundColor: "black",
    ...assets.globalStyle.circlePanelAtWidth(wp(10)),
    ...assets.globalStyle.itemInCenter,
    position: "absolute",
    top: hp(10),
    right: wp(-1),
  },
  imgView: {
    ...assets.globalStyle.circlePanelAtWidth(wp(30)),
    backgroundColor: "white",
    ...assets.globalStyle.itemInCenter,
    marginTop: hp(2.5),
    ...assets.globalStyle.shadow,
  },
  txtG: {
    fontFamily: assets.fontFamily.medium,
    fontSize: wp(3.8),
    marginTop: hp(2),
    color: "black",
  },
  styleG: {
    marginRight: wp(4),
    ...assets.globalStyle.itemInRow,
    marginTop: hp(0.5),
  },
  styleG1: {
    ...assets.globalStyle.itemInCenter,
    ...assets.globalStyle.circlePanelAtWidth(wp(5.5)),
    marginTop: hp(1),
    marginRight: wp(2),
    borderWidth: 1,
    borderColor: assets.borderColor,
  },
  styleG2: {
    backgroundColor: "white",
    ...assets.globalStyle.circlePanelAtWidth(wp(2)),
  },
  txtG1: {
    fontFamily: assets.fontFamily.semiBold,
    fontSize: wp(3.6),
    marginTop: hp(0.5),
  },
  modalD: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    ...assets.globalStyle.itemInCenter,
  },
  modalD1: {
    backgroundColor: "white",
    paddingVertical: hp(3),
    width: wp(92),
    marginHorizontal: wp(4),
    borderRadius: wp(4),
    ...assets.globalStyle.paddingV,
  },
  modalTxtD: { marginTop: hp(1), ...assets.globalTxt.regularFont(wp(3.8)) },
  modalD2: {
    marginTop: hp(3),
    ...assets.globalStyle.itemInRow,
    alignSelf: "flex-end",
  },
  modalD3: { width: wp(20) },
  modalTxtD1: {
    ...assets.globalTxt.boldFont(wp(3.2)),
    color: assets.neutral,
  },
  modalD4: { marginLeft: wp(2) },
  modalTxtD2: {
    ...assets.globalTxt.boldFont(wp(3.2)),
    color: assets.red,
    textAlign: "center",
  },
  verifyModal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  verifyModalView: {
    backgroundColor: "white",
    borderTopLeftRadius: wp(6),
    borderTopRightRadius: wp(6),
    ...assets.globalStyle.paddingV,
  },
  crossIcon: {
    ...assets.globalStyle.imageSize(wp(5)),
    alignSelf: "flex-end",
  },
  verifyModalCenter: { alignItems: "center" },
  verifyTxt: {
    fontSize: 20,
    marginTop: hp(2),
    fontFamily: assets.fontFamily.bold,
  },
  verifyTxt1: {
    textAlign: "center",
    fontSize: 14,
    marginTop: hp(2),
    fontFamily: assets.fontFamily.regular,
  },
  padding1: { paddingLeft: wp(2) },
  padding: { paddingLeft: wp(3) },
});
