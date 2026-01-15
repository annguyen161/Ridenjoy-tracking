import { FeaturedProductType, GeneralResponse } from '../../../../@types/type'
import { api } from '../../api'
import { ApiRoutes } from '../../config'

export type DetailProductResponse = {
  content: FeaturedProductType
} & GeneralResponse

export const productApi = api.injectEndpoints({
  endpoints: (build) => ({
    detailProduct: build.query<DetailProductResponse, string>({
      query: (idProduct) => ApiRoutes.DETAIL_PRODUCT(idProduct),
    }),
  }),
})

export const { useDetailProductQuery } = productApi
