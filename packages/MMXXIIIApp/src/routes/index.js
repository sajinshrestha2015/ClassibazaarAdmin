import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import { UserProfile, EditUserProfile } from "@classibazaarnepal-one/profile";

import PrivacyPolicy from "../screens/register/privacyPolicy/PrivacyPolicy";
import TermCondition from "../screens/register/termsConditions/TermCondition";
import { Dashboard } from "@classibazaarnepal-one/dashboard";
import VerifyPhoneOtp from "@classibazaarnepal-one/verify-phone-otp";

import { Login, Welcome, Authenticator } from "@classibazaarnepal-one/auth";

const Stack = createStackNavigator();

const MyStack = () => {
  return (
    <Stack.Navigator
      screenOptions={({ route, navigation }) => ({
        headerShown: false,
        gestureEnabled: false,
      })}
      //initialRouteName="Dashboard"
    >
      {/* Auth */}

      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="Authenticator" component={Authenticator} />

      <Stack.Screen name="Welcome" component={Welcome} />

      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen name="TermCondition" component={TermCondition} />

      <Stack.Screen name="UserProfile" component={UserProfile} />
      <Stack.Screen name="EditUserProfile" component={EditUserProfile} />
      <Stack.Screen name="VerifyPhoneOtp" component={VerifyPhoneOtp} />
    </Stack.Navigator>
  );
};

export default MyStack;
