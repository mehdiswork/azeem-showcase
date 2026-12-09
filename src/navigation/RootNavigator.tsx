import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, fontSizes } from '../theme';
import type { RootStackParamList, TabParamList } from './types';

import { SplashScreen } from '../screens/SplashScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { PhoneScreen } from '../screens/PhoneScreen';
import { OtpScreen } from '../screens/OtpScreen';
import { ProfileSetupScreen } from '../screens/ProfileSetupScreen';
import { LocationPermissionScreen } from '../screens/LocationPermissionScreen';
import { CitySelectScreen } from '../screens/CitySelectScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { ProviderProfileScreen } from '../screens/ProviderProfileScreen';
import { SearchResultsScreen } from '../screens/SearchResultsScreen';
import { EventTypeSheetScreen } from '../screens/EventTypeSheetScreen';
import { AiChatScreen } from '../screens/AiChatScreen';
import { AboutScreen } from '../screens/AboutScreen';
import { FaqScreen } from '../screens/FaqScreen';
import { PolicyScreen } from '../screens/PolicyScreen';
import { LanguageScreen } from '../screens/LanguageScreen';
import { ChangePlaceScreen } from '../screens/ChangePlaceScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { CartScreen } from '../screens/CartScreen';
import { PaymentScreen } from '../screens/PaymentScreen';
import { FavoriteAlbumScreen } from '../screens/FavoriteAlbumScreen';
import { RatingScreen } from '../screens/RatingScreen';
import { OrderDetailScreen } from '../screens/OrderDetailScreen';
import { RefundScreen } from '../screens/RefundScreen';
import { SearchAssistantScreen } from '../screens/SearchAssistantScreen';
import { BookingReviewScreen } from '../screens/BookingReviewScreen';
import { OrderReviewScreen } from '../screens/OrderReviewScreen';
import { PaymentSuccessScreen } from '../screens/PaymentSuccessScreen';
import { RefundStatusScreen } from '../screens/RefundStatusScreen';
import { CancelBookingScreen } from '../screens/CancelBookingScreen';
import { CancelConfirmScreen } from '../screens/CancelConfirmScreen';
import { DeliveryTimeScreen } from '../screens/DeliveryTimeScreen';
import { AddCardScreen } from '../screens/AddCardScreen';
import { BookingDetailScreen } from '../screens/BookingDetailScreen';
import ServiceProviderProfileScreen from '../screens/ServiceProviderProfileScreen';
import ServicePackageDetailScreen from '../screens/ServicePackageDetailScreen';
import ServiceCartScreen from '../screens/ServiceCartScreen';
import ServicePaymentScreen from '../screens/ServicePaymentScreen';
import ServiceOrderReviewScreen from '../screens/ServiceOrderReviewScreen';
import ServiceOrderDetailScreen from '../screens/ServiceOrderDetailScreen';
import { DesignHubScreen } from '../screens/DesignHubScreen';
import { SuggestionsScreen } from '../screens/SuggestionsScreen';
import { PriceDetailsScreen } from '../screens/PriceDetailsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

type TabName = keyof TabParamList;

const HomeSvg = ({ color }: { color: string }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M9 21V12h6v9" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const OrdersSvg = ({ color }: { color: string }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="3" width="18" height="18" rx="2" stroke={color} strokeWidth="1.8" />
    <Path d="M8 7h8M8 12h8M8 17h5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
  </Svg>
);
const HeartSvg = ({ color }: { color: string }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);
const BellSvg = ({ color }: { color: string }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M13.73 21a2 2 0 0 1-3.46 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TABS: { name: TabName; label: string }[] = [
  { name: 'Home', label: 'الرئيسية' },
  { name: 'Orders', label: 'طلبات' },
  { name: 'Favorites', label: 'المفضلة' },
  { name: 'Notifications', label: 'إشعارات' },
];

function TabBarIcon({ focused, name, label }: { focused: boolean; name: TabName; label: string }) {
  const color = focused ? colors.primary : colors.textMuted;
  return (
    <View style={styles.tabItem}>
      {name === 'Home' && <HomeSvg color={color} />}
      {name === 'Orders' && <OrdersSvg color={color} />}
      {name === 'Favorites' && <HeartSvg color={color} />}
      {name === 'Notifications' && <BellSvg color={color} />}
      <Text style={[styles.tabLabel, { color, fontWeight: focused ? '800' : '500' }]}>
        {label}
      </Text>
    </View>
  );
}

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarShowLabel: false,
      tabBarStyle: styles.tabBar,
    }}
  >
    {TABS.map((t) => {
      let Comp: React.ComponentType<any>;
      if (t.name === 'Home') Comp = HomeScreen;
      else if (t.name === 'Orders') Comp = OrdersScreen;
      else if (t.name === 'Favorites') Comp = FavoritesScreen;
      else Comp = NotificationsScreen;
      return (
        <Tab.Screen
          key={t.name}
          name={t.name}
          component={Comp}
          options={{
            tabBarIcon: ({ focused }) => <TabBarIcon focused={focused} name={t.name} label={t.label} />,
          }}
        />
      );
    })}
  </Tab.Navigator>
);

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.surface, primary: colors.primary },
};

export const RootNavigator: React.FC = () => (
  <NavigationContainer theme={navTheme}>
    <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={WelcomeScreen} />
      <Stack.Screen name="Phone" component={PhoneScreen} />
      <Stack.Screen name="Otp" component={OtpScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
      <Stack.Screen name="LocationPermission" component={LocationPermissionScreen} />
      <Stack.Screen name="CitySelect" component={CitySelectScreen} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="ProviderProfile" component={ProviderProfileScreen} />
      <Stack.Screen name="SearchResults" component={SearchResultsScreen} />
      <Stack.Screen name="EventTypeSheet" component={EventTypeSheetScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="AiChat" component={AiChatScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Faq" component={FaqScreen} />
      <Stack.Screen name="Policy" component={PolicyScreen} />
      <Stack.Screen name="Language" component={LanguageScreen} />
      <Stack.Screen name="ChangePlace" component={ChangePlaceScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Cart" component={CartScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="FavoriteAlbum" component={FavoriteAlbumScreen} />
      <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
      <Stack.Screen name="Rating" component={RatingScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Refund" component={RefundScreen} />
      <Stack.Screen name="SearchAssistant" component={SearchAssistantScreen} options={{ presentation: 'transparentModal', animation: 'fade' }} />
      <Stack.Screen name="BookingReview" component={BookingReviewScreen} />
      <Stack.Screen name="OrderReview" component={OrderReviewScreen} />
      <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} options={{ presentation: 'modal', gestureEnabled: false }} />
      <Stack.Screen name="RefundStatus" component={RefundStatusScreen} />
      <Stack.Screen name="CancelBooking" component={CancelBookingScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="CancelConfirm" component={CancelConfirmScreen} />
      <Stack.Screen name="DeliveryTime" component={DeliveryTimeScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="AddCard" component={AddCardScreen} />
      <Stack.Screen name="BookingDetail" component={BookingDetailScreen} />
      <Stack.Screen name="ServiceProviderProfile" component={ServiceProviderProfileScreen} />
      <Stack.Screen name="ServicePackageDetail" component={ServicePackageDetailScreen} />
      <Stack.Screen name="ServiceCart" component={ServiceCartScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="ServicePayment" component={ServicePaymentScreen} />
      <Stack.Screen name="ServiceOrderReview" component={ServiceOrderReviewScreen} />
      <Stack.Screen name="ServiceOrderDetail" component={ServiceOrderDetailScreen} />
      <Stack.Screen name="DesignHub" component={DesignHubScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Suggestions" component={SuggestionsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="PriceDetails" component={PriceDetailsScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  </NavigationContainer>
);

const styles = StyleSheet.create({
  tabBar: {
    height: 64,
    paddingTop: 6,
    paddingBottom: 8,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tabItem: { alignItems: 'center', justifyContent: 'center', minWidth: 64 },
  tabLabel: { fontSize: fontSizes.xs, marginTop: 2, textAlign: 'center' },
});
