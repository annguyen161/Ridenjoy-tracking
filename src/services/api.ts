import {
  BaseQueryFn,
  FetchArgs,
  createApi,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react'
import { RootState } from '../store'

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.API_URL,
  prepareHeaders: async (headers, { getState, endpoint }) => {
    const token = (getState() as RootState).account?.token

    if (token && endpoint !== 'refresh') {
      headers.set('Authorization', `Bearer ${token}`)
    }
    return headers
  },
})

const baseQueryWithInterceptor: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions)
  // console.log('args ---> ', JSON.stringify(args))
  // console.log('result ---> ', JSON.stringify(result))
  if (result.error && result.error.status === 401) {
  }
  return result
}

export const api = createApi({
  baseQuery: baseQueryWithInterceptor,
  endpoints: () => ({}),
  tagTypes: [
    'profile',
    'notification',
    'post',
    'info',
    'voucher',
    'couponStop',
    'event',
    'collectedPoint',
    'report',
    'myPost',
    'detailPost',
    'totalCouponAndVoucher',
    'order',
  ],
})
