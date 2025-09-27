import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Dashboard } from "@classibazaarnepal-one/dashboard";
import { MyAds } from "@classibazaarnepal-one/myads";
import { Favourite } from "@classibazaarnepal-one/favourite";
import { Inbox } from "@classibazaarnepal-one/inbox";
import CustomTabBar from "./CustomTabBar";
import AdFormStack from "@classibazaarnepal-one/adform";
const Tab = createBottomTabNavigator();

const TabRoutes = () => {
  return (
    <Tab.Navigator
      tabBar={CustomTabBar}
      screenOptions={({ route, navigation }) => ({ headerShown: false })}
    >
      <Tab.Screen name="DashboardHome" component={Dashboard} />
      <Tab.Screen name="MyAds" component={MyAds} />
      <Tab.Screen name="Phone" component={AdFormStack} />
      <Tab.Screen name="Favourite" component={Favourite} />
      <Tab.Screen name="Inbox" component={Inbox} />
    </Tab.Navigator>
  );
};

export default TabRoutes;
