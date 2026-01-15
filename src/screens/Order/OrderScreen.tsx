import { Platform } from 'react-native'
import { Box, Center, HStack, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import QRCode from 'react-native-qrcode-svg'
import { useSelector } from 'react-redux'
import { Colors } from '../../theme/Variables'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { RootStackScreenProps } from '../../../@types/navigation'
import { HeaderProfileSetting } from '../Profile/components/HeaderProfileSetting'
import { ScrollView, Text } from '../../components'
import { ItemCheckout } from './components/ItemCheckout'
import { accountSelector } from '../../store/selector/AccountSelector'

const OrderScreen = ({ navigation, route }: RootStackScreenProps<'Order'>) => {
  const { t } = useTranslation()
  const account = useSelector(accountSelector)
  const paymentSummary = [
    {
      title: 'order.orderNumber',
      value: route?.params?.infoOrder?.id,
    },
    {
      title: 'order.orderAmount',
      value: route?.params?.infoOrder?.amount,
    },
    {
      title: 'order.discountUsed',
      value: route?.params?.infoOrder?.discount_used,
    },
  ]

  const totalPaid = [
    {
      title: 'order.reward',
      value: `${route?.params?.infoOrder?.bonus_coin} ${t('ride.jcoins')}`,
    },
    {
      title: 'order.paymentTo',
      value: '',
    },
    {
      title: 'order.paymentMethod',
      value: route?.params?.infoOrder?.payment_method,
    },
    {
      title: 'order.transactionId',
      value: route?.params?.infoOrder?.transaction_id,
    },
  ]

  return (
    <Box
      bgColor={Colors.white}
      pt={
        (Platform.OS === 'ios' ? (handleCheckOfOldDevice() ? 45 : 60) : 30) *
        scaleH
      }
      height={height_screen}
      width={width_screen}
    >
      <HeaderProfileSetting
        t={t}
        onPressBack={() => navigation.navigate('Enjoy')}
        title={t('order.order').toUpperCase()}
        hideButton
      />
      <ScrollView bgColor={Colors.bgGray} contentContainerStyle={{ gap: 20 }}>
        <VStack
          bgColor={Colors.white}
          borderRadius={15 * scaleH}
          p="5"
          mt="5"
          space="5"
        >
          <Text font="montserrat-medium" color={Colors.text}>
            {t('order.thankYouOrder')}
          </Text>
          {route?.params?.infoOrder?.items?.map((item, index) => (
            <ItemCheckout
              key={index}
              product={{
                ...item?.product,
                quantity: item?.quantity,
                variation: item?.variation?.map((attribute) => ({
                  ...attribute,
                  selected_item: attribute?.items?.[0],
                })),
              }}
              divideItem={index !== route?.params?.infoOrder?.items?.length - 1}
              t={t}
            />
          ))}
        </VStack>
        <VStack
          bgColor={Colors.white}
          p="5"
          borderRadius={15 * scaleH}
          space="4"
        >
          <Text font="montserrat-bold" color={Colors.text} uppercase>
            {t('order.paymentSummary')}
          </Text>
          <VStack space="3">
            {paymentSummary?.map((item, index) => (
              <HStack key={index}>
                <Text size={14} font="montserrat-medium" color={Colors.text}>
                  {t(item?.title as any)}
                </Text>
                <Text
                  size={14}
                  font="montserrat-medium"
                  color={Colors.text}
                  maxWidth={250 * scaleW}
                >
                  {item?.value}
                </Text>
              </HStack>
            ))}
          </VStack>
        </VStack>
        <VStack
          bgColor={Colors.white}
          p="5"
          borderRadius={15 * scaleH}
          space="2.5"
        >
          <Text font="montserrat-bold" color={Colors.text} uppercase>
            {t('order.totalPaid', { total: route?.params?.infoOrder?.amount })}
          </Text>
          {totalPaid?.map((item, index) => (
            <HStack key={index}>
              <Text size={14} font="montserrat-medium" color={Colors.text}>
                {t(item?.title as any)}
              </Text>
              <Text size={14} font="montserrat-medium" color={Colors.text}>
                {item?.value}
              </Text>
            </HStack>
          ))}
        </VStack>
        <VStack
          bgColor={Colors.white}
          p="5"
          borderRadius={15 * scaleH}
          space="2.5"
        >
          <Text font="montserrat-bold" color={Colors.text} uppercase>
            {t('order.collectionDetails')}
          </Text>
          <Text font="montserrat-medium" color={Colors.text}>
            {t('order.shopName', {
              shopName: route?.params?.infoOrder?.shop?.shop_name,
            })}
          </Text>
          <Text font="montserrat-medium" color={Colors.text}>
            {t('enjoy.hours', {
              openTime: route?.params?.infoOrder?.shop?.opening_time,
              closeTime: route?.params?.infoOrder?.shop?.closing_time,
            })}
          </Text>
          <Text font="montserrat-medium" color={Colors.text}>
            {t('enjoy.phone', {
              phone: route?.params?.infoOrder?.shop?.phone,
            })}
          </Text>
          <Text font="montserrat-medium" color={Colors.text}>
            {t('enjoy.address', {
              address: route?.params?.infoOrder?.shop?.address,
            })}
          </Text>
        </VStack>
        <VStack
          mb={50 * scaleH}
          bgColor={Colors.white}
          p="5"
          borderRadius={15 * scaleH}
          space="2.5"
        >
          <Text font="montserrat-bold" color={Colors.text} uppercase>
            {t('order.showThisQR')}
          </Text>
          <Center>
            <QRCode
              value={`od_${route?.params?.infoOrder?.id}_${account?.id}`}
              size={150 * scaleH}
            />
          </Center>
          <Text size={14} font="montserrat-medium" color={Colors.text}>
            {t('order.bottomDetailOrder')}
          </Text>
        </VStack>
      </ScrollView>
    </Box>
  )
}

export default OrderScreen
