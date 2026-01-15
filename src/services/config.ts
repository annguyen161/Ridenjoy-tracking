export const ApiRoutes = {
  //authentication
  SIGN_IN: '/customer/auth/login',
  REGISTER: '/customer/auth/registration',
  RESEND_REGISTER: '/customer/auth/resent',
  VERIFICATION: '/customer/auth/verification',
  RESET_PASSWORD_SEND_OTP: '/user/forget-password/send-otp',
  RESET_PASSWORD_VERIFY_OTP: '/user/forget-password/verify-otp',
  RESET_PASSWORD: '/user/forget-password/reset',
  APPLE_SIGN_IN: '/user/forget-password/reset',
  LAST_LOGIN: '/customer/update-last-login',
  LAST_LOGOUT: '/customer/update-last-logout',
  LOGOUT: '/customer/auth/logout',

  //welcome
  ADD_SPORT: '/customer/favorite-sports',

  //profile
  USER_DETAIL: `/customer/info`,
  UPDATE_PROFILE: '/customer/update/profile',
  VERIFY_EMAIL_PROFILE: '/customer/update/verify-email',
  HISTORY_ROUTE: '/customer/history-route',
  NOTIFICATION_LIST: (page: number) =>
    `/customer/notification?limit=10&offset=${page}`,
  READ_NOTIFICATION: '/customer/notification/read',
  DELETE_NOTIFICATION: '/customer/notification/delete',
  DELETE_ACCOUNT: '/customer/remove-account',
  DELETE_FRAME_IMAGE: '/customer/delete-frame',
  CHANGE_PASSWORD: '/customer/auth/change-password',

  //ride
  ROUTE_MAPBOX: 'https://api.mapbox.com/directions/v5/mapbox/cycling',
  SEARCH_MAPBOX: 'https://api.mapbox.com/search/searchbox/v1/suggest',
  RETRIEVE_LOCATION_MAPBOX:
    'https://api.mapbox.com/search/searchbox/v1/retrieve',
  GET_TOKEN_ONEMAP: 'https://www.onemap.gov.sg/api/auth/post/getToken',
  ROUTE_ONEMAP: 'https://www.onemap.gov.sg/api/public/routingsvc/route',
  SEARCH_ONEMAP: 'https://www.onemap.gov.sg/api/common/elastic/search',
  SAVE_SEARCH_LOCATION: '/customer/search',
  SAVE_DISTANCE: '/customer/locations',
  UPDATE_LOCATION: '/ridenjoy',
  WEATHER: (lat: number, lon: number) =>
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m&forecast_days=1`,
  BIKE_PARKING: (lat: number, lon: number) =>
    `http://datamall2.mytransport.sg/ltaodataservice/BicycleParkingv2?Lat=${lat}&Long=${lon}`,
  AED_LOCATIONS:
    'https://www.onemap.gov.sg/api/public/themesvc/retrieveTheme?queryName=aed_locations',
  POI: '/customer/poi/list',
  DETAIL_POI: (idPoi: string) => `/customer/poi/detail/${idPoi}`,
  SET_SOS: `${process.env.SOCKET_URL}notifications/emergency-sos`,

  //post
  LIST_POSTS_LOGIN: (offset: number, limit: number) =>
    `/customer/communities/list?limit=${limit}&offset=${offset}`,
  LIST_POSTS: '/customer/communities',
  SHARE_MOMENT: '/customer/community',
  TOGGLE_LIKE: (id: string) => `/customer/community/${id}/toggle-like`,
  TOGGLE_LIKE_COMMENT: (id: string) => `/customer/comments/${id}/toggle-like`,
  COMMENT_BY_POST_LOGIN: (id: string) =>
    `/customer/comments?post_community_id=${id}`,
  COMMENT_BY_POST: (id: string) =>
    `/customer/communities/comments?post_community_id=${id}`,
  POST_COMMENT: '/customer/comments',
  MY_POST: '/customer/post-community/list-by-user',
  DELETE_POST: '/customer/post-community/destroy',
  DETAIL_POST_LOGIN: (idPost: string) => `customer/community/${idPost}`,
  DETAIL_POST: (idPost: string) => `customer/community/detail/${idPost}`,
  UPDATE_POST: '/customer/post-community/update',
  LIST_NEARBY_PEOPLE: '/customer/search-nearby',
  HASHTAG: '/customer/communities/hastags',

  //event
  EVENTS: 'customer/events/list',
  EVENTS_CHECKUSER_SUBMIT: '/customer/events/list/check-user',
  DETAIL_EVENT: (eventId: string) => `/customer/events/detail/${eventId}`,
  JOIN_CHALLENGES: `/customer/events/join-event`,
  LEADER_BOARD: (id: string, offset: number) =>
    `/customer/events/leader-board?id=${id}&limit=10&offset=${offset}`,
  END_RIDE_EVENT: '/customer/events/end-ride',

  //home
  BANNER_HOME: '/customer/banner',
  AD_HOME: '/customer/banner/ads',
  HOTSPOT: (page: number) => `/customer/hostspots/list?limit=10&offset=${page}`,
  DETAIL_HOTSPOT: (hotspotId: string) =>
    `/customer/hostspots/detail/${hotspotId}`,

  //shop
  SHOP_LIST: ({
    offset,
    limit,
    categoryId,
  }: {
    offset: number
    limit: number
    categoryId?: string
  }) =>
    `/customer/brand/list?limit=${limit}&offset=${offset}${
      categoryId ? `&category_id=${categoryId}` : ''
    }`,
  DETAIL_SHOP: (shopId: string) => `/customer/brand/detail/${shopId}`,

  //product
  DETAIl_CATEGORY_ENJOY: (id: string) => `/customer/brand/categories/${id}`,
  CATEGORIES_ENJOY: '/customer/brand/categories',
  DETAIL_PRODUCT: (productId: string) =>
    `/customer/products/details/${productId}`,
  SEARCH_PRODUCT: ({
    searchValue,
    offset,
  }: {
    searchValue: string
    offset: number
  }) =>
    `/customer/products/search?name=${searchValue}&limit=10&offset=${offset}`,

  //reward && coupon && voucher
  REWARD_LIST: '/customer/coupon/list',
  GET_BIKE_USED: `/customer/events/bike-event`,
  VOUCHER_LIST: '/customer/voucher/list',
  VOUCHER_OF_USER: '/customer/voucher/list-by-user',
  BUY_VOUCHER: '/customer/voucher/buy',
  TOTAL_COUPON_AND_VOUCHER_OF_USER: '/customer/total-coupon-and-voucher',
  STOP_LIST: ({ page, categoryId }: { page: number; categoryId?: string }) =>
    `/customer/parkings/list?limit=30&offset=${page}${
      categoryId ? `&category_id=${categoryId}` : ''
    }`,
  STOP_LIST_BY_USER: (page: number) =>
    `/customer/parkings/stop-by-user?limit=10&offset=${page}`,
  COLLECT_COUPON: '/customer/coupon/collect',
  DETAIL_STOP: (stopId: string) => `/customer/parkings/detail/${stopId}`,
  SCAN_QRCODE: '/customer/employee/scan-qr', //scanning for voucher and order

  //report
  TITLE_REPORT: '/customer/report/list-title',
  POST_REPORT: '/customer/report/add',
  LIST_REPORT: '/customer/report/list',
  DETAIL_REPORT: (id: string) => `/customer/report/detail/${id}`,

  //payment
  CREATE_STRIPE_PAYMENT: '/customer/events/create-stripe-payment',
  VERIFY_PAYMENT: '/customer/events/verify-payment',
  CREATE_STRIPE_PAYMENT_ORDER: '/customer/orders/create-stripe-payment',
  VERIFY_STRIPE_PAYMENT_ORDER: '/customer/orders/verify-payment',
  HCAPTCHA: '/customer/verify-capcha',

  //order
  PLACE_ORDER: '/customer/orders/create',
  ORDER_LIST: ({
    limit,
    offset,
    orderStatus,
  }: {
    limit: number
    offset: number
    orderStatus: string
  }) =>
    `/customer/orders/list-orders?limit=${limit}&offset=${offset}&order_status=${orderStatus}`,
  ORDER_DETAIL: (orderId: string) =>
    `/customer/orders/detail-orders/${orderId}`,
}
