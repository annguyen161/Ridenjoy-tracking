import { Fragment, useEffect, useRef, useState } from 'react'
import { Checkbox, HStack, VStack } from 'native-base'
import { useDispatch } from 'react-redux'
import { Image, StyleSheet, TouchableOpacity } from 'react-native'
import { FeaturedProductType, VariationType } from '../../../../@types/type'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { currency } from '../../../ultis/unitUtils'
import { showToastInfo } from '../../../ultis/toastUtil'
import { addToCart, removeFromCart, selectProduct } from '../../../store/cart'
import { ModalRemoveFromCart } from './ModalRemoveFromCart'

type ItemCartProps = {
  productInfo: {
    quantity: number
    selected?: boolean
    variation: VariationType[]
    tempId: string
  } & FeaturedProductType
  t: Function
  shopIdExist?: string
}

export const ItemCart = ({ productInfo, t, shopIdExist }: ItemCartProps) => {
  const dispatch = useDispatch()
  const [openModalConfirm, setOpenModalConfirm] = useState<boolean>(false)
  const shopIdExistRef = useRef<string>('')

  useEffect(() => {
    if (shopIdExist) {
      shopIdExistRef.current = shopIdExist
    } else {
      shopIdExistRef.current = ''
    }
  }, [shopIdExist])

  const handleAddToCart = () => {
    if (
      productInfo?.total_stock === productInfo?.quantity ||
      productInfo?.maximum_order_quantity === productInfo?.quantity
    ) {
      showToastInfo({
        title: t('toast.info'),
        message: t('info.infoFullSelection', {
          productName: productInfo?.name,
        }),
      })
    } else {
      dispatch(addToCart({ ...productInfo, quantity: 1 }))
    }
  }

  const handleRemoveFromCart = () => {
    dispatch(
      removeFromCart({
        tempId: productInfo?.tempId,
        quantityInStock: productInfo?.quantity,
      })
    )
  }

  return (
    <Fragment>
      <HStack space="2" bgColor="white" alignItems="center">
        <Checkbox
          value=""
          isChecked={productInfo?.selected ?? false}
          aria-label="selectProduct"
          style={{ width: 32 * scaleH, height: 32 * scaleH }}
          onChange={(e) => {
            if (e) {
              !shopIdExistRef.current ||
              (shopIdExistRef.current &&
                shopIdExistRef.current === productInfo?.shop?.id)
                ? dispatch(
                    selectProduct({ tempId: productInfo?.tempId, selected: e })
                  )
                : showToastInfo({
                    title: t('toast.info'),
                    message: t('info.unmatchingShop'),
                  })
            } else {
              dispatch(
                selectProduct({ tempId: productInfo?.tempId, selected: e })
              )
            }
          }}
          _checked={{
            borderColor: Colors.text,
            backgroundColor: Colors.text,
          }}
        />
        <HStack space="3">
          <Image
            source={{ uri: productInfo?.images?.[0] }}
            style={{ width: 150 * scaleW, height: 170 * scaleH }}
          />
          <VStack space="1">
            <Text
              font="montserrat-bold"
              color={Colors.text}
              maxWidth={185 * scaleW}
              numberOfLines={3}
            >
              {productInfo?.name}
            </Text>
            {Boolean(productInfo?.variation?.length) && (
              <Text
                font="montserrat-medium"
                color={Colors.text}
                maxWidth={185 * scaleW}
                numberOfLines={2}
                size={14}
              >
                {t('cart.variation', {
                  variation: productInfo?.variation?.reduce((total, curr) => {
                    return (total = `${total ? total + ', ' : ''}${
                      curr?.selected_item?.value
                    }`)
                  }, ''),
                })}
              </Text>
            )}
            <VStack space="1.5">
              <Text font="montserrat-bold" color={Colors.text} size={14}>
                {currency}
                {productInfo?.price}
              </Text>
              <HStack alignItems="center">
                <TouchableOpacity
                  style={styles.buttonStyle}
                  onPress={() =>
                    productInfo?.quantity > 1
                      ? handleRemoveFromCart()
                      : setOpenModalConfirm(true)
                  }
                >
                  <Text font="montserrat-bold" color={Colors.textDayTime}>
                    -
                  </Text>
                </TouchableOpacity>
                <Text
                  font="montserrat-medium"
                  color={Colors.text}
                  style={{ width: 50 * scaleW }}
                  center
                >
                  {productInfo?.quantity}
                </Text>
                <TouchableOpacity
                  style={styles.buttonStyle}
                  onPress={handleAddToCart}
                >
                  <Text font="montserrat-bold" color={Colors.textDayTime}>
                    +
                  </Text>
                </TouchableOpacity>
              </HStack>
            </VStack>
          </VStack>
        </HStack>
      </HStack>
      {openModalConfirm && (
        <ModalRemoveFromCart
          open
          t={t}
          onClose={() => setOpenModalConfirm(false)}
          onOk={handleRemoveFromCart}
        />
      )}
    </Fragment>
  )
}

const styles = StyleSheet.create({
  buttonStyle: {
    width: 30 * scaleH,
    height: 30 * scaleH,
    borderWidth: 1,
    borderColor: Colors.grey800,
    borderRadius: 15 * scaleH,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
