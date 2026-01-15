import {
  CategoryEnjoyType,
  DetailShopType,
  FeaturedProductType,
  FeaturedShopType,
  GeneralResponse,
} from '../../../../@types/type'
import { api } from '../../api'
import { ApiRoutes } from '../../config'

export type StopListType = {
  id?: string
  parking_name?: string
  location?: number[]
  images?: string[]
  description?: string
  address?: string
  opening_time?: string
  closing_time?: string
  created_at?: string
  updated_at?: string
  phone?: string
  coupons?: CouponType[]
  visit_count?: number
  is_active?: 0 | 1
  showCoupon?: boolean
  header_text?: string
  body_text?: string
  categories_joystop_id?: string
}

export type CouponType = {
  id: string
  coupon_type: any
  coupon_code: string
  description: string
  percent: string
  parking_id: string
  discount_id: any
  is_active: number
  created_at: string
  updated_at: string
  start_date: string
  end_date: string
  image: string
  used?: 0 | 1
  collected?: 0 | 1
}

export type StopListResponse = {
  content: StopListType[]
} & GeneralResponse

export type CollectCouponResponse = {
  content: {
    id: string
    coupon_id: string
    customer_user_id: string
    updated_at: string
    created_at: string
  }
} & GeneralResponse

export type CategoriesEnjoyResponse = {
  content: CategoryEnjoyType[]
} & GeneralResponse

export type DetailCategoryResponse = {
  content: {
    joy_stops: StopListType[]
    shop: FeaturedShopType[]
  } & CategoryEnjoyType
} & GeneralResponse

export type TotalCouponAndVoucherResponse = {
  content: {
    total_coupon: number
    total_voucher: number
  }
} & GeneralResponse

export type DetailStopResponse = {
  content: StopListType
} & GeneralResponse

export type DetailShopResponse = {
  content: DetailShopType
} & GeneralResponse

type DataSearchProduct = {
  searchValue: string
  offset: number
}

export type SearchProductResponse = {
  content: FeaturedProductType[]
} & GeneralResponse

export type ShopListResponse = {
  content: {
    current_page: number
    data: FeaturedShopType[]
  }
} & GeneralResponse

type DataShopList = {
  offset: number
  limit: number
  categoryId?: string
}

type AllStopListResponse = {
  content: {
    current_page: number
    data: StopListType[]
  }
} & GeneralResponse

export const enjoyApi = api.injectEndpoints({
  endpoints: (build) => ({
    allStopList: build.query<
      AllStopListResponse,
      { page: number; categoryId?: string }
    >({
      query: (data) => ({
        url: ApiRoutes.STOP_LIST(data),
      }),
      keepUnusedDataFor: 0,
    }),

    stopList: build.query<StopListResponse, { page: number }>({
      query: ({ page }) => ({
        url: ApiRoutes.STOP_LIST_BY_USER(page),
      }),
      providesTags: ['couponStop'],
      keepUnusedDataFor: 0,
    }),

    collectCoupon: build.mutation<CollectCouponResponse, string | undefined>({
      query: (coupon_id) => {
        return {
          body: { coupon_id },
          method: 'POST',
          url: ApiRoutes.COLLECT_COUPON,
        }
      },
      invalidatesTags: ['couponStop', 'totalCouponAndVoucher'],
    }),

    categories: build.query<CategoriesEnjoyResponse, void>({
      query: () => ({ url: ApiRoutes.CATEGORIES_ENJOY }),
      keepUnusedDataFor: 0,
    }),

    detailCategory: build.query<DetailCategoryResponse, string>({
      query: (idCategory) => ({
        url: ApiRoutes.DETAIl_CATEGORY_ENJOY(idCategory),
      }),
    }),

    totalCouponAndVoucherOfUser: build.query<
      TotalCouponAndVoucherResponse,
      void
    >({
      query: () => ({ url: ApiRoutes.TOTAL_COUPON_AND_VOUCHER_OF_USER }),
      providesTags: ['totalCouponAndVoucher'],
      keepUnusedDataFor: 0,
    }),

    detailStop: build.query<DetailStopResponse, string>({
      query: (idStop) => ({
        url: ApiRoutes.DETAIL_STOP(idStop),
      }),
    }),

    detailShop: build.query<DetailShopResponse, string>({
      query: (shopId) => ({
        url: ApiRoutes.DETAIL_SHOP(shopId),
      }),
    }),

    searchProduct: build.query<SearchProductResponse, DataSearchProduct>({
      query: (data) => ({
        url: ApiRoutes.SEARCH_PRODUCT(data),
      }),
    }),

    shopList: build.query<ShopListResponse, DataShopList>({
      query: (data) => ({
        url: ApiRoutes.SHOP_LIST(data),
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useStopListQuery,
  useCollectCouponMutation,
  useCategoriesQuery,
  useLazyDetailCategoryQuery,
  useTotalCouponAndVoucherOfUserQuery,
  useLazyDetailStopQuery,
  useDetailShopQuery,
  useLazySearchProductQuery,
  useShopListQuery,
  useAllStopListQuery,
  useLazyAllStopListQuery,
  useLazyShopListQuery,
} = enjoyApi
