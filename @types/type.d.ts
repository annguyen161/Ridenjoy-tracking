import { LatLng } from 'react-native-maps'
import { SOS } from '../src/screens/Ride/RideScreen'
import { ListHashtagType } from '../src/services/modules/moment'
import { PrivacyAvatar } from '../src/screens/Profile/ProfileSettingScreen'

export type PostType = {
  id: number
  description: string
  image: ImageSourcePropType
  avatar: ImageSourcePropType
  username: string
  time: string
  hashtag: string[]
  likes: number
  comments: number
  title: string
  tag_users: Partial<ListNearbyPeopleType>
  hash_tag: Partial<ListHashtagType>
}

export type FeatureType = {
  type: string
  properties: object
  geometry: {
    type: string
    coordinates: [number, number][]
  }
}

export type RouteFeatureType = {
  id?: number
  type: string
  features: FeatureType[]
}

export type UserDetail = {
  id: string
  username: string
  bike_name: string
  email: string
  phone: string
  date_of_birth: string
  gender: string
  profile_image: string
  fcm_token: null
  is_active: 1
  user_type: string
  remember_token: null
  deleted_at: null
  loyalty_point: number
  current_distance: number
  current_position: number[]
  reach_distance: number
  level: number
  j_coin: number | null
  notifications_not_read_count: number
  icon_level: string
  privacy: PrivacyAvatar
  role: 'customer-employee' | 'customer' | 'super-admin'
  reveal_avt: 0 | 1
  frame: string
}

export type FileImageType = {
  fileName?: string
  type?: string
  uri?: string
  name?: string
}

export type GeneralResponse = {
  response_code: string
  message: string
  errors: {
    error_code: string
    message: string
  }[]
}

export type SearchLocationType = {
  name: string
  mapbox_id: string
  feature_type: string
  place_formatted: string
  context: ContextType
  language: string
  maki?: string
  poi_category?: string[]
  poi_category_ids?: string[]
  external_ids: ExternalIds
  brand?: string[]
  address?: string
  full_address?: string
  brand_id?: string[]
  distance: number
}

export interface ContextType {
  country?: Country
  region?: Region
  postcode?: Postcode
  place?: Place
  neighborhood?: Neighborhood
  address?: Address
  street?: Street
}

export type SaveDistanceType = {
  user_id: string
  status: string
  time: string
  time_start: string
  coordinates_key: string
  coordinates: [number, number][]
  distance: number | null
  is_complete: number | null
  point: number | null
  id: string
  mode: string
  updated_at: string
  created_at: string
  avg_speed: number | null
  co2: number | null
}

export type HistoryRouteType = {
  time_start: string
  time_end: string
  coordinates: [number, number][]
  distance: number
  is_complete: 0 | 1
}

export type FeaturedProductType = {
  id: string
  shop: {
    id: string
    shop_name: string
  }
  name: string
  price: number
  description: string
  images: string[]
  status: number
  attributes: any
  choice_options: any
  tax_type: string
  tax: number
  discount_type: string
  discount: number
  unit: string
  total_stock: number
  capacity: number
  daily_needs: number
  popularity_count: number
  is_featured: number
  view_count: number
  attribute: {
    id: string
    name: string
    items: {
      id: string
      value: string
    }[]
  }[]
  maximum_order_quantity: number
  created_at: string
  updated_at: string
}

export type FeaturedShopType = {
  id: string
  categories_joystop_id: string
  shop_name: string
  phone: string
  location: number[]
  images: string[]
  description: string
  address: string
  opening_time: string
  closing_time: string
  created_at: string
  update_at: string
  header_text: string
  body_text: string
}

export type RouteStepType = {
  geometry: {
    coordinates: number[][]
    type: string
  }
  maneuver: {
    bearing_after: number
    bearing_before: number
    location: number[]
    modifier: string
    type: string
    instruction: string
  }
  mode: string
  driving_side: string
  name: string
  intersections: {
    out: number
    entry: boolean[]
    bearings: number[]
    location: number[]
    in?: number
  }[]
  weight: number
  duration: number
  distance: number
}

export type RouteStepDetail = {
  id: number
  routeStep: RouteStepType
}

export type UserOnMaps = {
  username: string
  email: string
  bike_name: string
  current_position: number[]
  distance: number
  is_sos: SOS
  id: string
  icon_level: string
  icon_path: string
  frame: string | null
}

export type ResponseUserOnMaps = {
  usersOnMapQuery: Array<UserOnMaps>
}

export type DetailEventType = {
  id: string
  user_id: string
  events_name: string
  image: string
  description: string
  short_description: string
  start_time: string
  end_time: string
  status: number
  created_at: string
  updated_at: string
  coordinates: number[][]
  user: UserDetail
  request_nationality: number
  data_policy: any
  pricing_options: PricingOptionType[]
  type_mode: string
  insurance: {
    status: boolean
    content: string
  }
  gift: {
    attribute: string
    items: {
      name: string
      price: number
    }[]
  } | null
  challenge_banner: {
    title: string
    description: string
  }
  registration_description: string
}

export type PricingOptionType = {
  name: string
  price: string
  discount: string
  type: 'percentage' | 'direct'
}

export type CategoryEvent = {
  id: string
  name: string
}

export type NotificationType = {
  id: string
  title: string
  description: string
  cover_image: string
  is_read: 0 | 1
  created_at: string
  updated_at: string
}

export type VoucherType = {
  id: string
  discount_title: string
  discount_type: string
  discount_amount: number
  discount_amount_type: string
  min_purchase: number
  max_discount_amount: number
  limit_per_user: number
  promotion_type: string
  is_active: 0 | 1
  start_date: string
  end_date: string
  created_at: string
  updated_at: string
  price: number
  description: string
  quantity: number
}

export type VoucherByUserType = {
  pivot: {
    user_id: string
    discount_id: string
    quantity: number
    total_amount: number
  }
} & VoucherType

export type VoucherListByUserType = {
  vouchers: VoucherType[]
}

export type BuyVoucherType = {
  user_id: string
  discount_id: string
  quantity: number
  total_amount: number
  id: string
  updated_at: string
  created_at: string
}

export type RideEvent = {
  event_id: string
  user_id: string
  distance: number
  joy_point: number
  j_coin: number
  point_collected: number[][]
  point_not_collected: number[][]
  co2: number
}

export type LeaderBoardType = {
  id: string
  event_id: string
  user_id: string
  distance: number
  joy_point: number
  created_at: string
  updated_at: string
  j_coin: number
  top: number
  name: string
  users: { username: string; profile_image: string }
}

export type ServiceType = {
  id: string
  images: string[]
  description: string
  address: string
  opening_time: string
  closing_time: string
  created_at: string
  updated_at: string
  phone: string
  name: string
  detail: {
    type: string
    id: string
    properties: {
      icon: string
    }
    geometry: {
      type: string
      coordinates: number[]
    }
  }
}

export type SearchOneMapType = {
  SEARCHVAL: string
  BLK_NO: string
  ROAD_NAME: string
  BUILDING: string
  ADDRESS: string
  POSTAL: string
  X: string
  Y: string
  LATITUDE: string
  LONGITUDE: string
}

export type RouteLineOneMapType = {
  routeGeometry: LatLng[]
  routeSummary: {
    start_point: string
    end_point: string
    total_time: number
    total_distance: number
  }
  routeInstruction: [
    string,
    string,
    number,
    string,
    number,
    string,
    string,
    string,
    string,
    string
  ]
}

export type BannerHomeType = {
  id: string
  banner_title: string
  banner_image: string
  is_active: 0 | 1
  created_at: string
  updated_at: string
}

export type HotspotType = {
  id: string
  hotspot_name: string
  location: number[]
  images: string
  short_description: string
  description: string
  address: string
  opening_time: string
  closing_time: string
  created_at: string
  updated_at: string
}

export type CategoryEnjoyType = {
  id: string
  parent_id: string | null
  name: string
  position: number
  status: 0 | 1
  image: string
  description: string
  created_at: string
  updated_at: string
}

export type POIType = {
  id: string
  image: string
  title: string
  type: string
  mobile: string
  address: string
  longitude: number
  latitude: number
  status: 0 | 1
  recommend: 0 | 1
  created_at: string
  updated_at: string
  LatLng: string
}

export type POIName =
  | 'AEDs'
  | 'water_coolers'
  | 'A_E'
  | 'shelters'
  | 'showers'
  | 'toilets'
  | 'bike_parking'
  | 'bike_shop'
  | 'bike_kiosk'
  | 'bike_rental'
  | 'bike_trails'
  | 'vending_machine'
  | 'petrol_stations'
  | 'dog_parks'

export type POIListType = {
  AEDs: POIType[]
  water_coolers: POIType[]
  A_E: POIType[]
  shelters: POIType[]
  showers: POIType[]
  toilets: POIType[]
  bike_parking: POIType[]
  bike_shop: POIType[]
  bike_kiosk: POIType[]
  bike_rental: POIType[]
  bike_trails: POIType[]
  vending_machine: POIType[]
  petrol_stations: POIType[]
  dog_parks: POIType[]
}

export type BikeParkingType = {
  Description: string
  Latitude: number
  Longitude: number
  RackType: string
  RackCount: number
  ShelterIndicator: string
}

export type PromotionEventType = {
  code: string
  discount: number
  discount_type: 'percentage' | 'direct'
}

export type ZoomLevelType = {
  longitudeDelta: number
  latitudeDelta: number
}

export type PlaceOrderType = {
  customer_id: string
  total_amount: number
  payment_method: string
  order_status: string
  id: string
  updated_at: string
  created_at: string
}

export type PaymentMethodType = 'online' | 'offline'

export type OrderResponseType = {
  id: string
  transaction_id: string
  customer_name: string
  bonus_coin: number
  discount_used: number
  amount: number
  payment_method: string
  shop: OrderType['shop']
  items: {
    id: string
    quantity: number
    variation: ProductVariationInOrder[]
    product: FeaturedProductType
  }[]
  created_at: string
  updated_at: string
}

type SaveRideProcessType = {
  distance: number
  avgSpeed: number
  mobilityMode: string
  routePassed: [number, number][]
  coordinateKey: string
}

type DetailShopType = {
  products: FeaturedProductType[]
} & FeaturedShopType

export type ItemOrderType = {
  id: number
  order_id: string
  product_id: string
  quantity: number
  variation: ProductVariationInOrder[]
  price: string
  created_at: string
  updated_at: string
  product: FeaturedProductType
}

export type OrderType = {
  id: string
  customer_id: string
  customer_name: string
  amount: string
  payment_method: string
  order_status: string
  bonus_coin: number
  transaction_id: string
  shop: {
    shop_name: string
    opening_time: string
    closing_time: string
    address: string
    phone: string
  }
  discount_used: number
  created_at: string
  updated_at: string
  items: ItemOrderType[]
}

export type VariationType = {
  id: string
  name: string
  selected_item: {
    id: string
    value: string
  }
}

export type ProductVariationInOrder = {
  id: string
  name: string
  items: {
    id: string
    value: string
  }[]
}

export type EventCoordinate = {
  new_coord: [number, number] | null // [106.8181, 10.6832]
  old_coord: string | null // "[106.8181, 10.6832]"
}

export type HcaptchaResponse = {
  response_code: string
  message: string
  content: {
    success: boolean
    error_codes: string[]
  }
  errors: string[]
}
