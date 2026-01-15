import {
  GeneralResponse,
  OrderResponseType,
  OrderType,
  PaymentMethodType,
  PlaceOrderType,
} from '../../../../@types/type'
import { api } from '../../api'
import { ApiRoutes } from '../../config'

export type PlaceOrderResponse = {
  content: PlaceOrderType
} & GeneralResponse

export type CreateStripePaymentOrderResponse = {
  content: {
    client_secret: string
    amount: number
    url: string
  }
} & GeneralResponse

export type VerifyPaymentOrderResponse = {
  content: OrderResponseType
} & GeneralResponse

export type DataPlaceOrder = {
  payment_method: PaymentMethodType
  total_amount: number
  discount_used: number
  voucher_id?: string
  shop_id: string
  items: {
    product_id: string
    quantity: number
    variation: [] | null
  }[]
}

export type DataCreateStripePaymentOrder = {
  order_id: string
  amount: number
  method_payment?: string
}

export type DataVerifyPaymentOrder = {
  payment_intent_id: string
  payment_method: string
  qr_code: string[]
} & DataCreateStripePaymentOrder

type OrderListResponse = {
  content: OrderType[]
} & GeneralResponse

type OrderDetailResponse = {
  content: OrderType
} & GeneralResponse

type DataOrderList = {
  limit: number
  offset: number
  orderStatus: string
}

export const orderApi = api.injectEndpoints({
  endpoints: (build) => ({
    placeOrder: build.mutation<PlaceOrderResponse, DataPlaceOrder>({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.PLACE_ORDER,
      }),
      invalidatesTags: ['order', 'totalCouponAndVoucher', 'profile'],
    }),

    createStripePaymentOrder: build.mutation<
      CreateStripePaymentOrderResponse,
      DataCreateStripePaymentOrder
    >({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.CREATE_STRIPE_PAYMENT_ORDER,
      }),
    }),

    verifyPaymentOrder: build.mutation<
      VerifyPaymentOrderResponse,
      DataVerifyPaymentOrder
    >({
      query: (data) => ({
        body: data,
        formData: true,
        method: 'POST',
        url: ApiRoutes.VERIFY_STRIPE_PAYMENT_ORDER,
      }),
      invalidatesTags: ['order'],
    }),

    orderList: build.query<OrderListResponse, DataOrderList>({
      query: (data) => ({
        url: ApiRoutes.ORDER_LIST(data),
      }),
      providesTags: ['order'],
      keepUnusedDataFor: 0,
    }),

    orderDetail: build.query<OrderDetailResponse, string>({
      query: (data) => ({
        url: ApiRoutes.ORDER_DETAIL(data),
      }),
    }),
  }),
})

export const {
  usePlaceOrderMutation,
  useCreateStripePaymentOrderMutation,
  useVerifyPaymentOrderMutation,
  useOrderListQuery,
  useOrderDetailQuery,
} = orderApi
