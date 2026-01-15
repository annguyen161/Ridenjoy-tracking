import { Image } from 'react-native'
import { HStack, Pressable, VStack } from 'native-base'
import { FeaturedShopType } from '../../../../@types/type'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { Text } from '../../../components'
import { LineTextContent } from './LineTextContent'

type ShopListProps = {
  t: Function
  onPress: (value: FeaturedShopType) => void
  data: FeaturedShopType[]
  onPressBack: () => void
}
export const ShopList = ({ t, onPress, data, onPressBack }: ShopListProps) => {
  return (
    <VStack space="5" px="4" pb={20 * scaleH}>
      <LineTextContent
        t={t}
        textLeft="enjoy.marketplace"
        textRight="enjoy.mainPage"
        uppercase
        onPressRight={onPressBack}
      />
      {data?.map((item, index) => (
        <Pressable key={index} onPress={() => onPress(item)}>
          <HStack
            bgColor={Colors.white}
            shadow={3}
            borderRadius={20 * scaleH}
            space="3"
          >
            <Image
              source={{ uri: item?.images?.[0] }}
              style={{ width: 120 * scaleW, height: 120 * scaleH }}
              borderRadius={20 * scaleH}
            />
            <VStack justifyContent="space-between" py="1.5">
              <Text
                font="montserrat-bold"
                color={Colors.text}
                maxWidth={250 * scaleW}
                numberOfLines={2}
                size={14}
              >
                {item?.shop_name}
              </Text>

              <VStack>
                <Text font="montserrat-medium" color={Colors.text} size={12}>
                  {t('enjoy.hours', {
                    openTime: item?.opening_time,
                    closeTime: item?.closing_time,
                  })}
                </Text>
                <Text font="montserrat-medium" color={Colors.text} size={12}>
                  {t('enjoy.phone', { phone: item?.phone })}
                </Text>
                <Text
                  font="montserrat-medium"
                  color={Colors.text}
                  size={12}
                  numberOfLines={2}
                  maxWidth={250 * scaleW}
                >
                  {t('enjoy.address', { address: item?.address })}
                </Text>
              </VStack>
            </VStack>
          </HStack>
        </Pressable>
      ))}
    </VStack>
  )
}
