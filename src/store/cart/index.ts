import { createSlice } from '@reduxjs/toolkit'
import { FeaturedProductType, VariationType } from '../../../@types/type'

const slice = createSlice({
  name: 'cart',
  initialState: {
    productInCart: [],
  } as CartStateType,
  reducers: {
    addToCart: (state, { payload }: AddToCartPayload) => {
      const issistedItem = state?.productInCart?.find(
        (item) => item?.id === payload?.id
      )
      let newProductInCart: ProductInCartType[] = []

      if (issistedItem) {
        if (issistedItem?.variation?.length) {
          const listVariationId = payload?.variation?.map(
            (item) => item?.selected_item?.id
          )
          let foundProduct = false
          newProductInCart = state?.productInCart?.map((item) => {
            if (
              item?.variation?.reduce((total, cur) => {
                return listVariationId?.includes(cur?.selected_item?.id)
                  ? total + 1
                  : total
              }, 0) === listVariationId?.length &&
              item?.id === payload?.id
            ) {
              foundProduct = true
              return { ...item, quantity: item?.quantity + payload?.quantity }
            } else {
              return item
            }
          })
          if (!foundProduct) {
            newProductInCart = [
              ...state?.productInCart,
              {
                ...payload,
                tempId: `${payload?.id}_${Math.floor(
                  Math.random() * 100000000
                )}`,
              },
            ]
          }
        } else {
          newProductInCart = state?.productInCart?.map((item) =>
            item?.id === payload?.id
              ? { ...item, quantity: item?.quantity + payload?.quantity }
              : item
          )
        }
      } else {
        newProductInCart = [
          ...state?.productInCart,
          {
            ...payload,
            tempId: `${payload?.id}_${Math.floor(Math.random() * 100000000)}`,
          }, //tempId is an unique key to identify the correct item
        ]
      }

      return {
        ...state,
        productInCart: newProductInCart,
      }
    },

    removeFromCart: (state, { payload }: RemoveFromCartPayload) => {
      let findProductToRemove = []

      if (payload?.quantityInStock > 1) {
        findProductToRemove = state?.productInCart?.map((item, index) =>
          item?.tempId === payload?.tempId
            ? { ...item, quantity: item?.quantity - 1 }
            : item
        )
      } else {
        findProductToRemove = state?.productInCart?.filter(
          (item) => item?.tempId !== payload?.tempId
        )
      }

      return {
        ...state,
        productInCart: findProductToRemove,
      }
    },

    removeProduct: (state, { payload }: RemoveProductPayload) => {
      return {
        ...state,
        productInCart: state?.productInCart?.filter(
          (item) => !payload?.productIdList?.includes(item?.tempId)
        ),
      }
    },

    selectProduct: (state, { payload }: SelectProductPayload) => {
      return {
        ...state,
        productInCart: state?.productInCart?.map((item) =>
          item?.tempId === payload?.tempId
            ? { ...item, selected: payload?.selected }
            : item
        ),
      }
    },

    clearCart: (state) => {
      return {
        ...state,
        productInCart: [],
      }
    },
  },
})

export const {
  addToCart,
  removeFromCart,
  removeProduct,
  clearCart,
  selectProduct,
} = slice.actions

export default slice.reducer

export type ProductInCartType = {
  quantity: number
  selected?: boolean
  variation: VariationType[]
  tempId: string
} & FeaturedProductType

type CartStateType = {
  productInCart: ProductInCartType[]
}

type AddToCartPayload = {
  payload: ProductInCartType
}

type RemoveFromCartPayload = {
  payload: { tempId: string; quantityInStock: number }
}

type RemoveProductPayload = {
  payload: {
    productIdList: string[]
  }
}

type SelectProductPayload = {
  payload: {
    tempId: string
    selected: boolean
  }
}
