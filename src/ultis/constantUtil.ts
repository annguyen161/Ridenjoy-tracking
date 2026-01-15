export const Sos = 'SOS'
export const cancelSos = 'Cancle SOS'
export const distanceShowReport = 500 //500m
export const distanceShowStopAhead = 200 //0.2km
export const distanceShowJstop = 20 //20m
export const linkMapOfOneMap =
  'https://www.onemap.gov.sg/maps/tiles/Default/{z}/{x}/{y}.png'
export const iconOneMap = 'https://www.onemap.gov.sg/images/OneMap.png'
export const imageAedLocation =
  'https://www.onemap.gov.sg/images/themesIcon/aed_locations.png'
export const sosCall = '995'
export const merchantName = 'zen-s'
export const ListIOSDevice = {
  IPSE: 'iPhone SE',
  IP6: 'iPhone 6',
  IP6_S: 'iPhone 6s',
  IP6_PLUS: 'iPhone 6 Plus',
  IP6_S_PLUS: 'iPhone 6s Plus',
  IP7: 'iPhone 7',
  IP7_PLUS: 'iPhone 7 Plus',
  IP8: 'iPhone 8',
  IP8_PLUS: 'iPhone 8 Plus',
  IPX: 'iPhone X',
  IPXR: 'iPhone XR',
  IPXS: 'iPhone XS',
  IPXS_MAX: 'iPhone XS Max',
  IP11: 'iPhone 11',
  IP11_PRO: 'iPhone 11 Pro',
  IP11_PRO_MAX: 'iPhone 11 Pro Max',
  IP12: 'iPhone 12',
  IP12_MINI: 'iPhone 12 mini',
  IP12_PRO: 'iPhone 12 Pro',
  IP12_PRO_MAX: 'iPhone 12 Pro Max',
  IP13: 'iPhone 13',
  IP13_MINI: 'iPhone 13 mini',
  IP13_PRO: 'iPhone 13 Pro',
  IP13_PRO_MAX: 'iPhone 13 Pro Max',
  IP14: 'iPhone 14',
  IP14_PRO: 'iPhone 14 Pro',
  IP14_PLUS: 'iPhone 14 Plus',
  IP14_PRO_MAX: 'iPhone 14 Pro Max',
  IP15: 'iPhone 15',
  IP15_PRO: 'iPhone 15 Pro',
  IP15_PLUS: 'iPhone 15 Plus',
  IP15_PRO_MAX: 'iPhone 15 Pro Max',
} as const

export const Role = {
  ADMIN: 'super-admin',
  CUSTOMER: 'customer',
  EMPLOYEE: 'customer-employee',
} as const

export const DistanceFilterForRide = {
  walk: 4,
  hike: 4,
  run: 8,
  cycle: 20,
  foldable_bike: 20,
  mountain_bike: 20,
  gravel_bike: 20,
  time_trial_bike: 20,
  fixie_bike: 20,
  bmx_bike: 20,
  cargo_bike: 20,
  recumbent_bike: 20,
  tandem_bike: 20,
  unicycle: 20,
  penny_farthing: 20,
  skateboard: 20,
  inline_skating: 20,
  kick_scooter: 20,
  pmd: 20,
  electric_bike: 25,
  pma: 20,
  motorised_wheelchair: 20,
  train_bus: 50,
} as const

export const DistanceFilterForEachMode = {
  walk: 5,
  hike: 5,
  run: 10,
  cycle: 20,
  foldable_bike: 20,
  mountain_bike: 20,
  gravel_bike: 20,
  time_trial_bike: 20,
  fixie_bike: 20,
  bmx_bike: 20,
  cargo_bike: 20,
  recumbent_bike: 20,
  tandem_bike: 20,
  unicycle: 20,
  penny_farthing: 20,
  skateboard: 20,
  inline_skating: 20,
  kick_scooter: 20,
  pmd: 20,
  electric_bike: 25,
  pma: 20,
  motorised_wheelchair: 20,
  train_bus: 50,
} as const

export const DistanceFilterForChallenge = {
  walk: 7,
  hike: 7,
  run: 14,
  cycle: 25,
  foldable_bike: 25,
  mountain_bike: 25,
  gravel_bike: 25,
  time_trial_bike: 25,
  fixie_bike: 25,
  bmx_bike: 25,
  cargo_bike: 25,
  recumbent_bike: 25,
  tandem_bike: 25,
  unicycle: 25,
  penny_farthing: 25,
  skateboard: 25,
  inline_skating: 25,
  kick_scooter: 25,
  pmd: 25,
  electric_bike: 25,
  pma: 25,
  motorised_wheelchair: 25,
  train_bus: 50,
} as const

export const OrderStatus = {
  ORDER_PLACED: 'pending',
  ORDER_PAID: 'paid',
  TO_RECEIVE: 'success',
  CANCEL: 'cancel',
  FAILED: 'failed',
} as const

export const SendPaymentMethodType = {
  CARD: 'card',
  PAYNOW: 'paynow',
} as const

export const DiscountAmountType = {
  PERCENT: 'percent',
  AMOUNT: 'amount',
} as const

export const RevealAvatar = {
  REVEAL_PROFILE_PHOTO: 'Reveal profile photo',
  DO_NOT_REVEAL_AVATAR: 'Do not reveal avatar',
} as const

export const SocketChannel = {
  LOCATION: 'location',
  USER: 'user',
  REPORT: 'report',
  STOP: 'stop',
  EVENT: 'receive-event',
  RECEIVE_LOCATION: 'receive-location',
  USER_CONNECTION: 'user-connection',
  USER_DISCONNECT: 'user-disconnect',
} as const

export const ResponseCode = {
  DEFAULT_200: 'default_200',
} as const

export const SpeedWarningForEachMode = {
  walk: 10,
  hike: 10,
  run: 15,
  cycle: 50,
  foldable_bike: 50,
  mountain_bike: 50,
  gravel_bike: 50,
  time_trial_bike: 50,
  fixie_bike: 50,
  bmx_bike: 50,
  cargo_bike: 50,
  recumbent_bike: 50,
  tandem_bike: 50,
  unicycle: 50,
  penny_farthing: 50,
  skateboard: 50,
  inline_skating: 50,
  kick_scooter: 50,
  pmd: 50,
  electric_bike: 50,
  pma: 50,
  motorised_wheelchair: 50,
  train_bus: 50,
} as const

export const PauseTime = 179 // After 180 seconds of the user being stationary, the app will pause.
export const distanceFilter50m = 0.05 // Joystop radius away from the user 50m
export const distanceFilter10m = 0.01 // Joystop radius away from the user 10m
export const distanceCollectPoint15m = 15 // User collect point radius 15m
export const DESTINATIONS_KEY = 'destinations'
