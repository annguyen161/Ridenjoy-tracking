import { Image, Pressable } from 'react-native'
import { HStack, VStack } from 'native-base'
import { StopListType } from '../../../services/modules/enjoy'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { Colors } from '../../../theme/Variables'
import { Text } from '../../../components'
import { LineTextContent } from './LineTextContent'

type JoyStopListProps = {
  t: Function
  onPress: (value: StopListType) => void
  data: StopListType[]
  onPressBack: () => void
}

export const JoyStopList = ({
  t,
  onPress,
  data,
  onPressBack,
}: JoyStopListProps) => {
  return (
    <VStack space="5" px="4" pb={20 * scaleH}>
      <LineTextContent
        t={t}
        textLeft="enjoy.joyStops"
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
                {item?.parking_name}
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
