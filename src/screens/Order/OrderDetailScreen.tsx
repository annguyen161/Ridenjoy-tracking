import { Box, Center, HStack, VStack } from 'native-base'
import { Platform, StyleSheet } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import QRCode from 'react-native-qrcode-svg'
import messaging from '@react-native-firebase/messaging'
import { Colors } from '../../theme/Variables'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { HeaderProfileSetting } from '../Profile/components/HeaderProfileSetting'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { useOrderDetailQuery } from '../../services/modules/order'
import { ItemCheckout } from './components/ItemCheckout'
import { accountSelector } from '../../store/selector/AccountSelector'
import { OrderStatus } from '../../ultis/constantUtil'
import { useEffect } from 'react'
import { showSuccessToast } from '../../ultis/toastUtil'

const OrderDetailScreen = ({
  route,
  navigation,
}: RootStackScreenProps<'OrderDetail'>) => {
  const { t } = useTranslation()
  const { data: dataOrderDetail } = useOrderDetailQuery(
    route?.params?.orderId as string
  )
  const account = useSelector(accountSelector)
  const paymentSummary = [
    {
      title: 'order.orderNumber',
      value: route?.params?.responseOrder?.id ?? dataOrderDetail?.content?.id,
    },
    {
      title: 'order.orderAmount',
      value: route?.params?.responseOrder
        ? Number(route?.params?.responseOrder?.amount) +
          Number(route?.params?.responseOrder?.discount_used)
        : Number(dataOrderDetail?.content?.amount) +
          Number(dataOrderDetail?.content?.discount_used),
    },
    {
      title: 'order.discountUsed',
      value:
        route?.params?.responseOrder?.discount_used ??
        dataOrderDetail?.content?.discount_used ??
        0,
    },
  ]

  const totalPaid = [
    {
      title: 'order.reward',
      value: `${
        route?.params?.responseOrder?.bonus_coin ??
        dataOrderDetail?.content?.bonus_coin
      } ${t('ride.jcoins')}`,
    },
    {
      title: 'order.paymentTo',
      value: '',
    },
    {
      title: 'order.paymentMethod',
      value:
        route?.params?.responseOrder?.payment_method ??
        dataOrderDetail?.content?.payment_method,
    },
    {
      title: 'order.transactionId',
      value:
        route?.params?.responseOrder?.transaction_id ??
        dataOrderDetail?.content?.transaction_id,
    },
  ]

  useEffect(() => {
    const unsubscribe = messaging().onMessage(() => {
      showSuccessToast({
        title: t('toast.success'),
        message: t('success.receivedOrder'),
      })
      navigation.goBack()
    })

    return unsubscribe
  }, [])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.bgGray }}>
      <Box style={styles.containerView}>
        <HeaderProfileSetting
          t={t}
          title="order.orderDetails"
          onPressBack={navigation.goBack}
          hideButton
        />
        <ScrollView
          bgColor={Colors.bgGray}
          flex={1}
          contentContainerStyle={{ gap: 20 * scaleH }}
        >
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
            {(
              route?.params?.responseOrder?.items ??
              dataOrderDetail?.content?.items
            )?.map((item, index) => (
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
                divideItem={false}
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
              {t('order.totalPaid', {
                total:
                  route?.params?.responseOrder?.amount ??
                  dataOrderDetail?.content?.amount,
              })}
            </Text>
            {(route?.params?.responseOrder?.transaction_id ??
            dataOrderDetail?.content?.transaction_id
              ? totalPaid
              : totalPaid?.slice(0, totalPaid?.length - 1)
            )?.map((item, index) => (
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
                shopName:
                  route?.params?.responseOrder?.shop?.shop_name ??
                  dataOrderDetail?.content?.shop?.shop_name,
              })}
            </Text>
            <Text font="montserrat-medium" color={Colors.text}>
              {t('enjoy.hours', {
                openTime:
                  route?.params?.responseOrder?.shop?.opening_time ??
                  dataOrderDetail?.content?.shop?.opening_time,
                closeTime:
                  route?.params?.responseOrder?.shop?.closing_time ??
                  dataOrderDetail?.content?.shop?.closing_time,
              })}
            </Text>
            <Text font="montserrat-medium" color={Colors.text}>
              {t('enjoy.phone', {
                phone:
                  route?.params?.responseOrder?.shop?.phone ??
                  dataOrderDetail?.content?.shop?.phone,
              })}
            </Text>
            <Text font="montserrat-medium" color={Colors.text}>
              {t('enjoy.address', {
                address:
                  route?.params?.responseOrder?.shop?.address ??
                  dataOrderDetail?.content?.shop?.address,
              })}
            </Text>
          </VStack>
          {!route?.params?.responseOrder &&
            dataOrderDetail?.content?.order_status ===
              OrderStatus.ORDER_PAID && (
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
                    value={`od_${dataOrderDetail?.content?.id}_${account?.id}`}
                    size={150 * scaleH}
                  />
                </Center>
                <Text size={14} font="montserrat-medium" color={Colors.text}>
                  {t('order.bottomDetailOrder')}
                </Text>
              </VStack>
            )}
        </ScrollView>
      </Box>
    </SafeAreaViewCustom>
  )
}

export default OrderDetailScreen

const styles = StyleSheet.create({
  containerView: {
    backgroundColor: Colors.white,
    position: 'absolute',
    width: width_screen,
    height: height_screen,
    paddingTop: Platform.select({
      ios: (handleCheckOfOldDevice() ? 45 : 60) * scaleH,
      android: 30 * scaleH,
    }),
  },
})
