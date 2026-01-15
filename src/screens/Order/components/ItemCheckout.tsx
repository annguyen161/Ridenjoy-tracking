import { Image } from 'react-native'
import { HStack, VStack } from 'native-base'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { Colors } from '../../../theme/Variables'
import { Text } from '../../../components'
import { FeaturedProductType, VariationType } from '../../../../@types/type'

type ItemCheckoutProps = {
  product: {
    quantity: number
    variation: VariationType[]
  } & FeaturedProductType
  divideItem: boolean
  t: Function
}
export const ItemCheckout = ({ product, divideItem, t }: ItemCheckoutProps) => {
  return (
    <HStack
      borderBottomWidth={divideItem ? 0.5 : 0}
      pb={divideItem ? 5 : 0}
      borderColor={Colors.grey800}
      space="3"
    >
      <Image
        source={{ uri: product?.images?.[0] }}
        style={{ width: 110 * scaleW, height: 110 * scaleH }}
        borderRadius={15 * scaleH}
      />
      <VStack justifyContent="space-between" flex={1}>
        <VStack>
          <Text font="montserrat-bold" color={Colors.text} numberOfLines={2}>
            {product?.name}
          </Text>
          <Text
            size={14}
            font="montserrat-medium"
            color={Colors.textGray}
            numberOfLines={1}
          >
            {product?.description}
          </Text>
          {product?.variation && (
            <Text
              size={14}
              font="montserrat-medium"
              color={Colors.textGray}
              numberOfLines={1}
            >
              {t('cart.variation', {
                variation: product?.variation?.reduce((total, curr) => {
                  return (total = `${total ? total + ', ' : ''}${
                    curr?.selected_item?.value
                  }`)
                }, ''),
              })}
            </Text>
          )}
        </VStack>
        <HStack alignItems="center" justifyContent="space-between">
          <Text font="montserrat-medium" color={Colors.textGray}>
            {t('order.quantity', { quantity: product?.quantity })}
          </Text>
          <Text font="montserrat-medium" color={Colors.text}>
            {t('enjoy.currency', { price: product?.price })}
          </Text>
        </HStack>
      </VStack>
    </HStack>
  )
}
