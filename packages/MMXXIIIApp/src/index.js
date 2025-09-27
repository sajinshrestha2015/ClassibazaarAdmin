import React, { useEffect } from "react";
import { ActivityIndicator, SafeAreaView, StatusBar, View } from "react-native";
import { Provider } from "react-redux";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import FlashMessage from "react-native-flash-message";
import { MenuProvider } from "react-native-popup-menu";
import { enableScreens } from "react-native-screens";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "./redux/createStore";
import {
  navigationRef,
  isReadyRef,
} from "@classibazaarnepal-one/rootnavigation";
// import RNBootSplash from "react-native-bootsplash";
import { ToastPopup } from "@classibazaarnepal-one/toastpopup";
import { enableLatestRenderer } from "react-native-maps";

import Routes from "./routes";

enableScreens();
enableLatestRenderer();

const App = () => {
  // useEffect(() => {
  //   let init = async () => {
  //     // …do multiple async tasks
  //   };
  //   init().finally(() => {
  //     // without fadeout: RNBootSplash.hide()
  //     RNBootSplash.hide({ fade: true });
  //   });
  // }, []);

  return (
    <MenuProvider>
      <Provider store={store}>
        <PersistGate
          loading={<ActivityIndicator size="small" color="#000" />}
          persistor={persistor}
        >
          <SafeAreaView style={{ flex: 1 }}>
            <NavigationContainer
              ref={navigationRef}
              onReady={() => {
                isReadyRef.current = true;
              }}
            >
              <Routes />
              <ToastPopup />
              <FlashMessage position="top" />
            </NavigationContainer>
          </SafeAreaView>
        </PersistGate>
      </Provider>
    </MenuProvider>
  );
};

export default App;
