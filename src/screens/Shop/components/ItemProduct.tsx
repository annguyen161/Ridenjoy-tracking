import { useMemo } from 'react'
import { Image, Pressable } from 'react-native'
import { FeaturedProductType } from '../../../../@types/type'
import { scaleH, width_screen } from '../../../ultis/Dimensions'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { currency } from '../../../ultis/unitUtils'

type ItemProductProps = {
  productInfo: FeaturedProductType
  onPressProduct: () => void
  t: Function
}
export const ItemProduct = ({
  productInfo,
  onPressProduct,
  t,
}: ItemProductProps) => {
  const productOutOfStock = useMemo(() => {
    return productInfo?.total_stock === 0
  }, [])

  return (
    <Pressable
      style={{ width: width_screen / 2 - 24, paddingBottom: 20 * scaleH }}
      onPress={onPressProduct}
    >
      <Image
        source={{
          uri: productInfo?.images?.[0],
        }}
        style={{
          width: '100%',
          height: 175 * scaleH,
          opacity: productOutOfStock ? 0.5 : 1,
        }}
      />
      <Text
        font="montserrat-medium"
        color={Colors[productOutOfStock ? 'textDayTime' : 'text']}
      >
        {productInfo?.name}
      </Text>
      <Text
        font="montserrat-medium"
        color={Colors[productOutOfStock ? 'textDayTime' : 'green1000']}
      >
        {currency}
        {productInfo?.price}
      </Text>
      {productOutOfStock && (
        <Text font="montserrat-medium" color={Colors.textDayTime}>
          {t('cart.outOfStock')}
        </Text>
      )}
    </Pressable>
  )
}
