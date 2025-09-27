import messaging, { firebase } from "@react-native-firebase/messaging";
import { Platform } from "react-native";
import PushNotification from "react-native-push-notification";
import PushNotificationIOS from "@react-native-community/push-notification-ios";
import { authTypes } from "@classibazaarnepal-one/auth/src";
import { AllActions } from "@classibazaarnepal-one/react-context-actions";
const localNotification = (remoteMessage, dispatch) => {
  console.warn("ASdfadsfasd", remoteMessage);
  if (Platform.OS == "android") {
    PushNotification.localNotification({
      channelId: "fcm_fallback_notification_channel", // (required)
      channelName: "My channel",
      //... You can use all the options from localNotifications
      message: remoteMessage.notification.body, // (required)
      title: remoteMessage.notification.title,
    });
  } else {
    PushNotificationIOS.addNotificationRequest({
      id: remoteMessage.messageId,
      body: remoteMessage.notification.body,
      title: remoteMessage.notification.title,
    });
  }
};
const createChannel = (actions, navigation) => {
  console.log("createChannel");
  PushNotification.configure({
    onRegister: function (token) {
      console.log("FCM_TOKEN", token);
    },
    onNotification: function (notification) {
      console.log(
        notification?.userInteraction,
        "onNotification",
        notification
      );
      if (notification?.userInteraction) {
        redirection(
          { data: { data: notification?.data } },
          actions,
          navigation
        );
      }
    },
    popInitialNotification: true,
    requestPermissions: true,
  });
  PushNotification.createChannel(
    {
      channelId: "fcm_fallback_notification_channel", // (required)
      channelName: "My channel", // (required)
      channelDescription: "A channel to categorise your notifications", // (optional) default: undefined.
      soundName: "default", // (optional) See `soundName` parameter of `localNotification` function
      importance: 4, // (optional) default: 4. Int value of the Android notification importance
      vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
    },
    (created) => console.log(`createChannel returned '${created}'`)
  );
};
export const handleNotification = async (props, actions, store, navigation) => {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  console.log(enabled, "Notification Permission");
  if (enabled) {
    createChannel(actions, navigation);

    messaging()
      .getToken()
      .then((token) => {
        console.log("FCM token", token);
        const payload = {
          token: token,
          os: Platform.OS,
        };
        actions({
          payload,
          type: "SAVE_TOKEN_FCM",
        });
      });
    await messaging()
      .registerDeviceForRemoteMessages()
      .then(() => {
        messaging()
          .getToken()
          .then((token) => {
            console.log("FCM token", token);
            const payload = {
              token: token,
              os: Platform.OS,
            };
            actions({
              payload,
              type: "SAVE_TOKEN_FCM",
            });
          });
      })
      .catch((e) => {
        messaging()
          .getToken()
          .then((token) => {
            console.log("FCM token", token);
            const payload = {
              token: token,
              os: Platform.OS,
            };
            actions({
              payload,
              type: "SAVE_TOKEN_FCM",
            });
          });
        console.log("notification get token error", e);
      });

    messaging().onNotificationOpenedApp(async (remoteMessage) => {
      console.log(remoteMessage, "onNotificationOpenedApp");
      if (remoteMessage.data.redirectDto != null) {
        const data = JSON.parse(remoteMessage.data.redirectDto);
        console.log("remoteMessagedata", remoteMessage);
        // localNotification(remoteMessage, actions, store);
        // actions(
        //   allActions(
        //     {...data, ...store.request.trip},
        //     {
        //       attempt: 'TRIP_RECEIVED',
        //     },
        //   ),
        // );
      }
    });

    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      console.log(remoteMessage, "setBackgroundMessageHandler");
      if (remoteMessage.data.redirectDto != null) {
        const data = JSON.parse(remoteMessage.data.redirectDto);
        console.log("remoteMessagedata", remoteMessage);
        // localNotification(remoteMessage, actions, store);
        // actions(
        //   allActions(
        //     {...data, ...store.request.trip},
        //     {
        //       attempt: 'TRIP_RECEIVED',
        //     },
        //   ),
        // );
      }
    });

    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        redirection(remoteMessage, actions, navigation);
        console.log(remoteMessage, "getInitialNotification");
      });
    messaging().onMessage((remoteMessage) => {
      console.log(remoteMessage, "remoteMessages");
      // redirection(remoteMessage, actions, navigation);
      if (Platform.OS == "ios") {
        localNotification(remoteMessage, actions);

        // localNotification(remoteMessage, actions);
      }
      if (remoteMessage?.data?.page == "OFFER") {
        const data = remoteMessage?.data?.type_id.split("#");
        AllActions(actions, {
          payload: null,
          options: {
            baseUrl: "https://classibazaar.com.au/cbazaar_api/api/",
            method: "get",
            endPoint: `/v3/offers_detail?post_id=${data[0]}&offer_id=${data[1]}`,
            types: authTypes.GET_CHAT,
            bearerToken: false,
            onSuccess: (response) => {},
            onFailure: () => {},
            // contentType: CONTENT_TYPE.JSON,
          },
        });
      }
    });
  }
};

const redirection = (remoteMessage, actions, navigation) => {
  console.log(remoteMessage, "redirection message");
  if (remoteMessage?.data?.page === "OFFER_REPLY") {
    const data = remoteMessage?.data?.type_id.split("#");
    navigation.navigate("Inbox", {
      item: { post_id: data[2] },
    });
  } else if (remoteMessage?.data?.page === "OFFER") {
    const data = remoteMessage?.data?.type_id.split("#");
    navigation.navigate("ChatScreen", {
      item: { post_id: data[0], id: data[1] },
    });
  } else if (remoteMessage?.data?.page === "ADD_ADS") {
    navigation.navigate("ProductDetails", {
      item: {
        post_id: remoteMessage?.data?.type_id,
      },
    });
  } else if (remoteMessage?.data?.page === "WISHLIST") {
    navigation.navigate("Favourite");
  } else if (remoteMessage?.data?.page === "Business Services") {
    navigation.navigate("BusinessDashboard");
  } else if (remoteMessage?.data?.page === "REALSTATE") {
    navigation.navigate("RealStateDashboard");
  } else if (remoteMessage?.data?.page === "JOB") {
    navigation.navigate("JobDashboard");
  } else if (remoteMessage?.data?.page === "CAR") {
    navigation.navigate("DashboardCar");
  } else if (remoteMessage?.data?.page?.includes("ENQUIRY_REPLY")) {
    navigation.navigate("ClassiLeads");
  }
};
