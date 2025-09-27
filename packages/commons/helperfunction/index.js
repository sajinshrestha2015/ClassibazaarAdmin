import {
  Alert,
  Dimensions,
  PermissionsAndroid,
  Platform,
  ToastAndroid,
} from "react-native";
import moment from "moment";
import Toast from "react-native-toast-message";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { PERMISSIONS, request, check } from "react-native-permissions";
import { isEmpty } from "lodash";

export const CustomAlert = (message, type = "danger") => {
  const typeSet = type.toLowerCase() == "danger" ? "error" : type;
  Toast.show({
    text1: message,
    type: typeSet,
  });
};
export function getFirstLetters(str) {
  const firstLetters = str
    .split(" ")
    .map((word) => word.charAt(0))
    .join("");

  return firstLetters;
}

export function validateAustralianPhoneNumber(phoneNumber) {
  // Australian phone number format: +61 (0)X XXXX XXXX or 0X XXXX XXXX
  // Examples: +61 2 1234 5678, 02 1234 5678
  const regex = /^(?:\+61|0)(?:2|3|4|7|8)\d{8}$/;

  // Test the input phone number against the regex pattern
  return regex.test(phoneNumber);
}
export const toRad = (Value) => {
  return (Value * Math.PI) / 180;
};
export const calcCrow = (
  { latitude: lat1, longitude: lon1 },
  { latitude: lat2, longitude: lon2 }
) => {
  var R = 6371; // km
  var dLat = toRad(parseFloat(lat2) - parseFloat(lat1));
  var dLon = toRad(parseFloat(lon2) - parseFloat(lon1));
  var lat1 = toRad(parseFloat(lat1));
  var lat2 = toRad(parseFloat(lat2));

  var a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  var d = R * c;
  return d;
};

export const getRegionForCoordinates = (a) => {
  let points = a.filter((v) => isObject(v));
  console.log("POINTS", points);
  // points should be an array of { latitude: X, longitude: Y }
  let minX, maxX, minY, maxY;

  // init first point
  ((point) => {
    minX = point.latitude;
    maxX = point.latitude;
    minY = point.longitude;
    maxY = point.longitude;
  })(points[0]);

  // calculate rect
  points.map((point) => {
    minX = Math.min(minX, point.latitude);
    maxX = Math.max(maxX, point.latitude);
    minY = Math.min(minY, point.longitude);
    maxY = Math.max(maxY, point.longitude);
  });

  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;
  const deltaX = maxX - minX;
  const deltaY = maxY - minY;

  return {
    latitude: midX,
    longitude: midY,
    latitudeDelta: deltaX,
    longitudeDelta: deltaY,
  };
};

/* for showing the  error in the andrid and the ios */
export const appAlert = (msgalert = "") => {
  if (Platform.OS == "ios") {
    alert(msgalert);
  } else {
    ToastAndroid.show(msgalert, 5);
  }
};

/* Inserting the new data to the arrraya of the data  */

export const insertAt = (array, index, element) => {
  let data = array;
  const remains = data.splice(index);
  return [...data, element, ...remains];
};

export const timeAgo = (date) => {
  return moment.utc(date).local().startOf("seconds").fromNow();
};
export const customTimeAgo = (date, format = "YYYY-MM-DD hh:mm:ss") => {
  return moment.utc(date, format).local().startOf("seconds").fromNow();
};
/* for valdating the card number */
export const validCardNumber = (number) => {
  let shortCode = number.split("-").join("");

  return shortCode.length == 16;
};
export const timeStatus = (time) => {
  const data = moment.utc(time).local().format("h:mm A");
  return data;
};

export const validationError = (errorData, errorMessage = "Please Check") => {
  for (const [key, value] of Object.entries(errorData)) {
    if (value === true) {
      if (key === "password_confirm" || key === "confirmPassword") {
        CustomAlert(`Password did not match.`);
        return true;
      }
      if (key === "dob") {
        CustomAlert("User need to be at least of 18 years.");
        return;
      }
      CustomAlert(
        `${errorMessage} ${key
          .split(/(?=[A-Z])/)
          .join(" ")
          .split("_")
          .join(" ")
          .toUpperCase()} Field.`
      );
      return true;
    }
  }
};
export const getTextSearchResultFromLatLng = (
  query = "",
  callback = () => {}
) => {
  const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${query}&components=country:au&key=AIzaSyDI2L0hJI3Q-C-TmfdhoZTQcMpBDETg4dM`;
  // const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${query}&components=country:au&types=address&types=geocode&key=AIzaSyDI2L0hJI3Q-C-TmfdhoZTQcMpBDETg4dM`;
  fetch(url)
    .then((data) => data.json())
    .then((data) => callback(data));
};
export const placeDetailsViaId = (
  place_id,
  callback = (v) => console.log(v)
) => {
  fetch(
    `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place_id}&components=country:au&key=AIzaSyDI2L0hJI3Q-C-TmfdhoZTQcMpBDETg4dM`
  )
    .then((v) => v.json())
    .then((v) => callback(v));
};

export function decodeHTMLEntities(text) {
  var entities = [
    ["amp", "&"],
    ["apos", "'"],
    ["#x27", "'"],
    ["#x2F", "/"],
    ["#39", "'"],
    ["#47", "/"],
    ["lt", "<"],
    ["gt", ">"],
    ["nbsp", " "],
    ["quot", '"'],
    ["bull", "•"],
    ["rsquo", "'"],
  ];

  for (var i = 0, max = entities.length; i < max; ++i)
    text = text.replace(
      new RegExp("&" + entities[i][0] + ";", "g"),
      entities[i][1]
    );

  return text;
}
export const remainingDays = (date = "2015-05-14") => {
  let eventdate = moment(date);
  let todaysdate = moment();
  return eventdate.diff(todaysdate, "days");
};

export const remainingDaysHourTime = (date = "2023-06-02 12:00:00:00") => {
  // Given date and time
  const givenYear = moment(date, "YYYY-MM-DD HH:mm:ss").format("YYYY");
  const givenMonth = moment(date, "YYYY-MM-DD HH:mm:ss").format("MM");
  const givenDay = moment(date, "YYYY-MM-DD HH:mm:ss").format("DD");
  const givenTime = moment(date, "YYYY-MM-DD HH:mm:ss").format("HH:mm:ss");

  // Get the current date and time
  const now = new Date();

  // Create a new date object with the given values
  const givenDate = new Date(givenYear, givenMonth - 1, givenDay);
  const givenTimeParts = givenTime.split(":");
  givenDate.setHours(givenTimeParts[0], givenTimeParts[1], givenTimeParts[2]);

  // Calculate the difference in milliseconds
  const difference = givenDate.getTime() - now.getTime();

  // Convert milliseconds to days, hours, minutes, and seconds
  const remainingDays = Math.floor(difference / (1000 * 60 * 60 * 24));
  const remainingHours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const remainingMinutes = Math.floor((difference / (1000 * 60)) % 60);
  const remainingSeconds = Math.floor((difference / 1000) % 60);

  // Display the remaining time
  console.log(
    `Remaining time: ${remainingDays} days, ${remainingHours} hours, ${remainingMinutes} minutes, ${remainingSeconds} seconds`
  );
  return {
    remainingDays,
    remainingHours,
    remainingMinutes,
    remainingSeconds,
  };
};

export const timeChange = (openingTime, closingTime) => {
  const data =
    moment(openingTime, "h:mm a").format("h:mm A") +
    "-" +
    moment(closingTime, "h:mm a").format("h:mm A");
  return data;
};

export const dateAtTime = (date) => {
  const data =
    moment.utc(date).local().format("DD-MM-YYYY") +
    " at \n" +
    moment.utc(date).local().format("HH:MM:SS");
  return data;
};

const uploadPhoto = (response, callback) => {
  console.log(response.assets, "asssets");
  let newFile = {
    ...response.assets[0],
    name: response.assets[0].fileName,
  };

  const formdata = new FormData();

  console.log("fileaw", newFile);
  formdata.append("files", newFile);
  console.log(formdata, "formData");
  callback(formdata, newFile);
};

export const uploadImage = async (
  camera = false,
  setData = (data) => console.log("Data"),
  crop = false
) => {
  const status = await request(
    Platform.OS === "ios" ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA
  );
  console.log("status", status, status);
  const picker = camera ? launchCamera : launchImageLibrary;

  picker({
    mediaType: "photo",
    includeBase64: true,
    quality: 0.8,
    maxWidth: 800, // Set the maximum width for the image
    maxHeight: 800, // Set the maximum height for the image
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
          // setData(data);
          uploadPhoto(data, (formdata, data) => {
            setData(formdata, data);
          });
        }
      } else {
        const pathSplit = data.path.split("/");
        uploadPhoto(
          {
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
          },
          (formdata, data) => {
            setData(formdata, data);
          }
        );
        // setData({
        //   assets: [
        //     {
        //       ...data,
        //       base64: data.data,
        //       fileName: pathSplit.pop(),
        //       fileSize: data.size,
        //       height: data.height,
        //       type: data.mime,
        //       uri: data.path,
        //       width: data.width,
        //     },
        //   ],
        // });
      }
    })
    .catch((err) => console.log(err));
};

export const requestCameraPermission = async (camera) => {
  try {
    let granted = null;
    if (Platform.OS == "android") {
      granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: "App Camera Permission",
          message: "App needs access to your camera",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        camera();
      } else {
        console.log("Camera permission denied");
      }
    } else {
      request(
        Platform.OS === "ios"
          ? PERMISSIONS.IOS.CAMERA
          : PERMISSIONS.ANDROID.CAMERA
      ).then(async (result) => {
        //console.warn(result, 'the valeu of the result');
        await camera();
      });
    }
  } catch (err) {
    //console.warn(err);
  }
};

export const isCloseToBottom = ({
  layoutMeasurement,
  contentOffset,
  contentSize,
}) => {
  const paddingToBottom = 20;
  return (
    layoutMeasurement.height + contentOffset.y >=
    contentSize.height - paddingToBottom
  );
};

export const checkPermission = async (permissionCheck = () => {}) => {
  if (Platform.OS === "android") {
    const checkStatus = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
    );
    console.log(checkStatus, "checkstatus");
    if (checkStatus) {
      permissionCheck(false);
    }
  } else {
    const permissionStatus = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
    console.log(permissionStatus, "checkstatus");
    if (permissionStatus !== "granted") {
      permissionCheck(false);
    }
  }
};

export const permissionCheck = async () => {
  let checkBool = false;
  if (Platform.OS === "android") {
    const checkStatus = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
    );
    console.log(checkStatus, "status");

    if (checkStatus) {
      checkBool = true;
    }
  } else {
    const permissionStatus = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

    if (permissionStatus == "granted") {
      checkBool = true;
    }
  }
  return checkBool;
};

export function cleanText(input) {
  // Remove HTML tags
  var withoutHtml = input.replace(/<[^>]*>/g, "");

  // Remove \n and \r
  var withoutLineBreaks = withoutHtml.replace(/[\r\n]/g, "");

  return withoutLineBreaks;
}

export function removeTrailingCommas(inputString) {
  // Use a regular expression to remove all commas at the end of the string
  return inputString.replace(/,+$/g, "");
}

export const removeFirstCharIfItIsZero = (str) => {
  return str.replace(/^(0|61)+/, "");
};

export function hasNumber(str) {
  return /\d/.test(str);
}

export const requestNotificationPermission = async () => {
  if (Platform.OS === "android") {
    try {
      PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
      )
        .then((response) => {
          console.log(response, "permission notification check");
          if (!response) {
            PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
            );
          }
        })
        .catch((err) => {
          console.log("Notification Error=====>", err);
        });
    } catch (err) {
      console.log(err);
    }
  }
};
export const checkNotificationPermission = async () => {
  let result = false;
  if (Platform.OS === "android") {
    try {
      PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
      )
        .then((response) => {
          console.log(response, "permission notification check");
          result = response;
        })
        .catch((err) => {
          console.log("Notification Error=====>", err);
        });
    } catch (err) {
      console.log(err);
    }
  } else {
    result = true;
  }
  return result;
};

export function intToString(number) {
  // if (!Number.isInteger(number) || number < 0 || number > 9999) {
  //   return;
  // }
  if (isEmpty(number)) {
    return;
  }

  if (number >= 1000) {
    if (number >= 1000000000) {
      // Kharab
      return (number / 1000000000).toFixed(1) + "Kh";
    } else if (number >= 10000000) {
      // Crore
      return (number / 10000000).toFixed(1) + "Cr";
    } else if (number >= 100000) {
      // Lakh
      return (number / 100000).toFixed(1) + "Lakh";
    } else {
      // Thousand
      return (number / 1000).toFixed(1) + "K";
    }
  } else {
    return number.toString();
  }
}
