import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Phone: undefined;
  Otp: { phone: string };
  ProfileSetup: undefined;
  LocationPermission: undefined;
  CitySelect: undefined;
  Main: undefined;
  ProductDetail: { id: string };
  ProviderProfile: { id: string };
  SearchResults: { category?: string } | undefined;
  EventTypeSheet: undefined;
  AiChat: undefined;
  About: undefined;
  Faq: undefined;
  Policy: undefined;
  Language: undefined;
  ChangePlace: undefined;
  Profile: undefined;
  Cart: undefined;
  Payment: { total: number; flow?: 'booking' } | undefined;
  FavoriteAlbum: { id: string };
  Rating: { type?: 'food' | 'venue'; orderId?: string } | undefined;
  OrderDetail: { id?: string } | undefined;
  Refund: undefined;
  SearchAssistant: undefined;
  BookingReview: { id?: string } | undefined;
  OrderReview: undefined;
  PaymentSuccess: undefined;
  RefundStatus: undefined;
  CancelBooking: { id?: string } | undefined;
  CancelConfirm: undefined;
  DeliveryTime: undefined;
  AddCard: undefined;
  BookingDetail: { id?: string } | undefined;
  ServiceProviderProfile: { id: string };
  ServicePackageDetail: { id: string; providerId?: string };
  ServiceCart: undefined;
  ServicePayment: { total: number };
  ServiceOrderReview: undefined;
  ServiceOrderDetail: { id?: string } | undefined;
  DesignHub: undefined;
  Suggestions: undefined;
  PriceDetails: { standId?: string } | undefined;
};

export type TabParamList = {
  Home: undefined;
  Notifications: undefined;
  Favorites: undefined;
  Orders: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;
