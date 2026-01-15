import { api } from '../../api'
import { ApiRoutes } from '../../config'
import {
  BuyVoucherType,
  FileImageType,
  GeneralResponse,
  HistoryRouteType,
  NotificationType,
  OrderType,
  UserDetail,
  VoucherListByUserType,
  VoucherType,
} from '../../../../@types/type'
import { DataResetPasswordVerifyOtp } from '../auth'
import { PostResponse } from '../discover'
import { ShareMomentResponse } from '../moment'

export type DataUpdateProfile = {
  username: string
  date_of_birth?: string | Date
  gender?: string
  profile_image?: FileImageType
  password?: string
  privacy?: string
  locationSetting?: string
  batteryOptimization?: string
  address?: string
  revealAvatar?: string
  frameImage?: FileImageType
}

export type DataReadNotification = {
  is_all: 0 | 1
  id?: string
}

export type DataDeleteNotification = {
  id: string
}

export type DataBuyVoucher = {
  discount_id: string
  quantity: number
}

type MyRideResponse = {
  content: HistoryRouteType[]
} & GeneralResponse

type NotificationListResponse = {
  content: {
    current_page: number
    data: NotificationType[]
  }
} & GeneralResponse

type VerifyEmailProfileResponse = {
  content: UserDetail
} & GeneralResponse

export type CouponType = {
  id: string
  coupon_type: string
  coupon_code: string
  description: string
  percent: string
  parking_id: string
  discount_id: string
  is_active: number
  created_at: string
  updated_at: string
  parking: ParkingType
  used: 0 | 1
}

export type ParkingType = {
  id: string
  parking_name: string
  location: number[]
  images: string[]
  description: string
  address: string
  opening_time: string
  closing_time: string
  created_at: string
  updated_at: string
}

export type RewardResponse = {
  content: CouponType[]
} & GeneralResponse

type ReadNotificationResponse = {
  content: null
} & GeneralResponse

type VoucherListResponse = {
  content: VoucherType[]
} & GeneralResponse

type VoucherListByUserResponse = {
  content: VoucherListByUserType
} & GeneralResponse

type BuyVoucherResponse = {
  content: BuyVoucherType
} & GeneralResponse

export type DeletePostResponse = {
  content: null
} & GeneralResponse

export type DeleteData = {
  id: string
  _method?: string
}

export type ScanVoucherResponse = {
  content: {
    id: string
    coupon_id: string
    customer_user_id: string
    created_at: string
    updated_at: string
    used: boolean
    collected: number
    coupon: CouponType
  } & OrderType
} & GeneralResponse

type DataScanVoucher = {
  qr_code: string
}

type DeleteFrameImageResponse = {
  content: null
} & GeneralResponse

export const profileApi = api.injectEndpoints({
  endpoints: (build) => ({
    myRideList: build.query<MyRideResponse, void>({
      query: () => ApiRoutes.HISTORY_ROUTE,
      keepUnusedDataFor: 0,
    }),

    notificationList: build.query<NotificationListResponse, number>({
      query: (page: number) => ApiRoutes.NOTIFICATION_LIST(page),
      keepUnusedDataFor: 0,
    }),

    readNotification: build.mutation<
      ReadNotificationResponse,
      DataReadNotification
    >({
      query: ({ is_all, id }) => ({
        body: {
          is_all,
          id,
        },
        method: 'POST',
        url: ApiRoutes.READ_NOTIFICATION,
      }),
      invalidatesTags: ['profile'],
    }),

    deleteNotification: build.mutation<
      ReadNotificationResponse,
      DataDeleteNotification
    >({
      query: ({ id }) => ({
        body: {
          id,
        },
        method: 'POST',
        url: ApiRoutes.DELETE_NOTIFICATION,
      }),
    }),

    verifyEmailProfile: build.mutation<
      VerifyEmailProfileResponse,
      DataResetPasswordVerifyOtp
    >({
      query: ({ identity, otp, identity_type }) => ({
        body: {
          identity,
          otp,
          identity_type,
        },
        method: 'POST',
        url: ApiRoutes.VERIFY_EMAIL_PROFILE,
      }),
    }),

    voucherList: build.query<VoucherListResponse, void>({
      query: () => ApiRoutes.VOUCHER_LIST,
      keepUnusedDataFor: 0,
    }),

    voucherListByUser: build.query<VoucherListByUserResponse, void>({
      query: () => ApiRoutes.VOUCHER_OF_USER,
      providesTags: ['voucher'],
      keepUnusedDataFor: 0,
    }),

    buyVoucher: build.mutation<BuyVoucherResponse, DataBuyVoucher>({
      query: ({ discount_id, quantity }) => ({
        body: {
          discount_id,
          quantity,
        },
        method: 'POST',
        url: ApiRoutes.BUY_VOUCHER,
      }),
      invalidatesTags: ['voucher', 'profile', 'totalCouponAndVoucher'],
    }),
    reward: build.query<RewardResponse, void>({
      query: () => ApiRoutes.REWARD_LIST,
      providesTags: ['couponStop'],
      keepUnusedDataFor: 0,
    }),
    myPost: build.query<PostResponse, void>({
      query: () => ApiRoutes.MY_POST,
      providesTags: ['myPost', 'post'],
      keepUnusedDataFor: 0,
    }),
    deleteMyPost: build.mutation<DeletePostResponse, DeleteData>({
      query: (data) => ({
        method: 'POST',
        body: { id: data?.id, _method: 'DELETE' },
        url: ApiRoutes.DELETE_POST,
      }),
      invalidatesTags: ['myPost', 'post'],
    }),
    updateMyPost: build.mutation<
      ShareMomentResponse,
      Partial<ShareMomentResponse>
    >({
      query: (data) => ({
        body: data,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data;',
        },
        url: ApiRoutes.UPDATE_POST,
      }),
      invalidatesTags: ['myPost', 'post'],
    }),
    scanQRCode: build.mutation<ScanVoucherResponse, DataScanVoucher>({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.SCAN_QRCODE,
      }),
    }),
    deleteFrameImage: build.mutation<DeleteFrameImageResponse, void>({
      query: () => ({
        method: 'DELETE',
        url: ApiRoutes.DELETE_FRAME_IMAGE,
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useMyRideListQuery,
  useNotificationListQuery,
  useLazyNotificationListQuery,
  useVerifyEmailProfileMutation,
  useRewardQuery,
  useReadNotificationMutation,
  useDeleteNotificationMutation,
  useVoucherListQuery,
  useVoucherListByUserQuery,
  useBuyVoucherMutation,
  useMyPostQuery,
  useDeleteMyPostMutation,
  useUpdateMyPostMutation,
  useScanQRCodeMutation,
  useDeleteFrameImageMutation,
} = profileApi
