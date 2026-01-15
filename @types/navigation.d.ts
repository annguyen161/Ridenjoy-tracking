import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native'
import type { StackScreenProps } from '@react-navigation/stack'
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs'
import { Animated } from 'react-native'
import { DataUpdateProfile } from '../src/services/modules/profile'
import {
  DetailEventType,
  HistoryRouteType,
  OrderResponseType,
  OrderType,
  SaveRideProcessType,
  SearchLocationType,
  VariationType,
} from './type'
import { ListHashtagType } from '../src/services/modules/moment'
import { CouponType, StopListType } from '../src/services/modules/enjoy'
import { TypeProgressEvent } from '../src/screens/Home/components/Home'
import { SourceImageType } from '../src/screens/Home/DetailPostScreen'

export type RootStackParamList = {
  Splash: undefined
  Wellcome: undefined
  SignIn: undefined
  SignUp: undefined
  Forget: undefined
  Verification: { email: string }
  ResetPassword: { email: string; otp: string }
  Ride: { beforeScreen: () => void; itemFeaturedShop?: StopListType }
  Tab?: { selectTabHome: string }
  Home:
    | {
        scrollViewRef?: Animated
        selectTab: string
        setSelectBottomTab: (value: number) => void
      }
    | undefined
  Profile: undefined
  ProfileSetting: undefined
  MyProfile: {
    name: string
    photo?: string
    data?: string | Date
  }
  TermPolicy: undefined
  TagPeople: {
    people?: ListTagPeople | undefined
    setPeople?: (ListTagPeople) => void
  }
  ShareJoy: {
    location?: { latitude: number; longitude: number }
    selectLocationJoy?: [number, number]
    listTagPeople?: ListTagPeople | undefined
    listHashtag?: ListHashtagType | undefined
    content?: string | undefined
    images?: { uri: string; type?: string }[]
    routeMap?: {
      distance?: number | null | undefined
      time?: string
      uriMap?: string
    }
    id?: string
    nameLocation?: string
    mode?: string
    title?: string
    is_show_location?: 0 | 1
    setShowReportSheet?: Dispatch<SetStateAction<boolean>>
  }
  AddLocation: {
    location: { latitude: number; longitude: number } | undefined
    setSelectLocationJoy: (value: [number, number]) => void
    setNameLocation: Dispatch<SetStateAction<string>>
  }
  MyRide: undefined
  TripHistory: { historyRoute: HistoryRouteType }
  Enjoy:
    | { scrollViewRef?: Animated; setSelectBottomTab: (value: number) => void }
    | undefined
  MyCoins: undefined
  DetailEvent: { eventId: string; isRegister: 0 | 1 }
  AddLabel: {
    hashtags?: ListHashtagType | undefined
    setHashtags?: (ListHashtagType) => void
  }
  NotificationList: undefined
  MyRewards: { coupons?: CouponType[]; nameStop?: string } | undefined
  JoinChallengesForm: { detailEvent: DetailEventType }
  CollectPoint: {
    detailEvent?: DetailEventType
    leaderBoardId: string
    joyPoint: number
    pointCollected: number[][] | null
    pointNotCollected: number[][]
    typeProgress?: TypeProgressEvent
    dataSaveProcess?: {
      time: string
      mode: string
      routePassed: [number, number][]
      distance: number
    }
  }
  LeaderBoard: { detailEvent: DetailEventType }
  OneMapRide: {
    beforeScreen: () => void
    itemFeaturedShop?: StopListType
    scrollViewRef?: Animated
    rideProcess?: SaveRideProcessType
    typeProgress?: TypeProgressEvent
  }
  MyPost: undefined
  DetailPost: { images: SourceImageType[] }
  DetailProduct: { productId: string }
  Checkout: {
    cart: Array<{ variation: VariationType[] } & FeaturedProductType>
    fromCart: boolean
  }
  Order: { infoOrder: OrderResponseType }
  MerchantRedemption: undefined
  DetailShop: { shopId: string }
  MyCart: undefined
  SearchProduct: undefined
  MyOrder: undefined
  OrderDetail: { orderId?: string; responseOrder?: OrderType }
  WebView: { link: string }
  ChangePassword: undefined
  ContactUs: undefined
}

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  StackScreenProps<RootStackParamList, T>

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
