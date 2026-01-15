import { api } from '../../api'
import { ApiRoutes } from '../../config'
import {
  CategoryEvent,
  DetailEventType,
  FileImageType,
  GeneralResponse,
  HcaptchaResponse,
  LeaderBoardType,
  PromotionEventType,
  RideEvent,
} from '../../../../@types/type'

type DetailEventResponse = {
  content: DetailEventType
} & GeneralResponse

type CategoryEventResponse = {
  content: {
    data: Array<CategoryEvent>
  }
} & GeneralResponse

type SubmitJoinChallengeData = {
  event_id: string
  bike_id: string
  gift_name?: string
  category_events_id: string
  gender: string
  name: string
  gender_child: string
  name_of_child: string
  age_of_child: number
  date_of_birth: string
  identification_number: string
  identification_image: FileImageType
}

export type JoinChallengeResponse = {
  content: {
    amount: number
    event_id: string
    option_name: string
    promotion: PromotionEventType[]
  }
} & GeneralResponse

type BikeUsedResponse = CategoryEventResponse

export type DataLeaderBoard = {
  id: string
  limit: number
  offset: number
}

export type DataEndRideEvent = {
  leader_board_id: string
  distance: number
  joy_point?: number
  j_coin: number
  point_collected: number[][]
  point_not_collected: number[][]
  co2: number
}

export type CurrentUserOnLeaderBoardType = {
  point_collected?: number[][] | null
  point_not_collected?: number[][]
} & LeaderBoardType

type LeaderBoardResponse = {
  content: {
    total_page: number
    data: LeaderBoardType[]
    current_user: CurrentUserOnLeaderBoardType
  }
} & GeneralResponse

type EndRideResponse = {
  content: RideEvent
} & GeneralResponse

export type DataCreateStripePayment = {
  event_id: string
  price: number
}

export type DataVerifyPayment = {
  payment_intent_id: string
  category_events: string
} & Omit<DataCreateStripePayment, 'price'>

type CreateStripePaymentResponse = {
  content: { client_secret: string; amount: number }
} & GeneralResponse

type VerifyPaymentResponse = {} & GeneralResponse

type DataHcaptcha = {
  token: string
} & HcaptchaResponse

export const eventApi = api.injectEndpoints({
  endpoints: (build) => ({
    detailEvent: build.query<DetailEventResponse, string>({
      query: (eventId) => ApiRoutes.DETAIL_EVENT(eventId),
    }),
    bikeUsed: build.query<BikeUsedResponse, void>({
      query: () => `${ApiRoutes.GET_BIKE_USED}`,
    }),
    submitJoinChallenge: build.mutation<
      JoinChallengeResponse,
      SubmitJoinChallengeData
    >({
      query: (data) => {
        return {
          body: data,
          method: 'POST',
          formData: true,
          headers: {
            'Content-Type': 'multipart/form-data;',
          },
          url: ApiRoutes.JOIN_CHALLENGES,
        }
      },
      invalidatesTags: ['event'],
    }),
    leaderBoard: build.query<LeaderBoardResponse, DataLeaderBoard>({
      query: ({ id, offset }) => `${ApiRoutes.LEADER_BOARD(id, offset)}`,
      providesTags: ['collectedPoint'],
      keepUnusedDataFor: 0,
    }),
    endRideEvent: build.mutation<EndRideResponse, DataEndRideEvent>({
      query: (data) => {
        return {
          body: data,
          method: 'POST',
          url: ApiRoutes.END_RIDE_EVENT,
        }
      },
      invalidatesTags: ['collectedPoint'],
    }),
    createStripePayment: build.mutation<
      CreateStripePaymentResponse,
      DataCreateStripePayment
    >({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.CREATE_STRIPE_PAYMENT,
      }),
    }),
    verifyPayment: build.mutation<VerifyPaymentResponse, DataVerifyPayment>({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.VERIFY_PAYMENT,
      }),
      invalidatesTags: ['event'],
    }),
    hcaptcha: build.mutation<HcaptchaResponse, DataHcaptcha>({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.HCAPTCHA,
      }),
    }),
  }),
})

export const {
  useDetailEventQuery,
  useBikeUsedQuery,
  useSubmitJoinChallengeMutation,
  useLeaderBoardQuery,
  useEndRideEventMutation,
  useCreateStripePaymentMutation,
  useVerifyPaymentMutation,
  useHcaptchaMutation,
} = eventApi
