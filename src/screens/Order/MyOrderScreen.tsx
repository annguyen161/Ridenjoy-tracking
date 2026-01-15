import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Platform, StyleSheet } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Box, Center } from 'native-base'
import {
  TabView,
  SceneMap,
  TabBar,
  SceneRendererProps,
  NavigationState,
} from 'react-native-tab-view'
import messaging from '@react-native-firebase/messaging'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from '../Profile/components/HeaderProfileSetting'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  width_screen,
} from '../../ultis/Dimensions'
import {
  useCreateStripePaymentOrderMutation,
  useOrderListQuery,
} from '../../services/modules/order'
import { ItemOrder } from './components/ItemOrder'
import { PaymentMethod } from '../Event/components/PaymentMethod'
import { showToastError } from '../../ultis/toastUtil'
import { SkeletonItemCheckout } from './components/SkeletonItemCheckout'
import { OrderStatus } from '../../ultis/constantUtil'

type SceneProps = {
  t: Function
  onPress: (value: string) => void
}

export type HandlePressPayProps = {
  orderId: string
  amount: string
}

const OrderPlaced = memo(
  ({
    t,
    onPress,
    onPressToPay,
  }: {
    onPressToPay: (value: HandlePressPayProps) => void
  } & SceneProps) => {
    const { data: dataOrderList, isLoading } = useOrderListQuery({
      limit: 15,
      offset: 1,
      orderStatus: OrderStatus.ORDER_PLACED,
    })

    return (
      <ScrollView
        bgColor={Colors.bgGray}
        flex={1}
        pt="5"
        contentContainerStyle={{ gap: 20 * scaleH, paddingBottom: 70 * scaleH }}
      >
        {isLoading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <SkeletonItemCheckout key={index} />
          ))
        ) : Boolean(dataOrderList?.content?.length) ? (
          dataOrderList?.content?.map((item, index) => (
            <ItemOrder
              key={index}
              t={t}
              orderInfo={item}
              onPress={onPress}
              onPressToPay={onPressToPay}
              orderStatus={OrderStatus.ORDER_PLACED}
            />
          ))
        ) : (
          <Text
            font="montserrat-medium"
            color={Colors.textDayTime}
            center
            style={{ paddingTop: 20 }}
          >
            {t('order.emptyOrderList')}
          </Text>
        )}
      </ScrollView>
    )
  }
)

const OrderPaid = memo(({ t, onPress }: SceneProps) => {
  const {
    data: dataOrderList,
    isLoading,
    refetch,
  } = useOrderListQuery({
    limit: 15,
    offset: 1,
    orderStatus: OrderStatus.ORDER_PAID,
  })

  useEffect(() => {
    const unsubscribe = messaging().onMessage(() => {
      refetch()
    })

    return unsubscribe
  }, [])

  return (
    <ScrollView
      bgColor={Colors.bgGray}
      flex={1}
      pt="5"
      contentContainerStyle={{ gap: 20 * scaleH, paddingBottom: 70 * scaleH }}
    >
      {isLoading ? (
        Array.from({ length: 3 }).map((_, index) => (
          <SkeletonItemCheckout key={index} />
        ))
      ) : Boolean(dataOrderList?.content?.length) ? (
        dataOrderList?.content?.map((item, index) => (
          <ItemOrder
            key={index}
            t={t}
            orderInfo={item}
            onPress={onPress}
            orderStatus={OrderStatus.ORDER_PAID}
          />
        ))
      ) : (
        <Text
          font="montserrat-medium"
          color={Colors.textDayTime}
          center
          style={{ paddingTop: 20 }}
        >
          {t('order.emptyOrderList')}
        </Text>
      )}
    </ScrollView>
  )
})

const ToReceive = memo(({ t, onPress }: SceneProps) => {
  const {
    data: dataOrderList,
    isLoading,
    refetch,
  } = useOrderListQuery({
    limit: 15,
    offset: 1,
    orderStatus: OrderStatus.TO_RECEIVE,
  })

  useEffect(() => {
    const unsubscribe = messaging().onMessage(() => {
      refetch()
    })

    return unsubscribe
  }, [])

  return (
    <ScrollView
      bgColor={Colors.bgGray}
      flex={1}
      pt="5"
      contentContainerStyle={{ gap: 20 * scaleH, paddingBottom: 70 * scaleH }}
    >
      {isLoading ? (
        Array.from({ length: 3 }).map((_, index) => (
          <SkeletonItemCheckout key={index} />
        ))
      ) : Boolean(dataOrderList?.content?.length) ? (
        dataOrderList?.content?.map((item, index) => (
          <ItemOrder
            key={index}
            t={t}
            orderInfo={item}
            onPress={onPress}
            orderStatus={OrderStatus.TO_RECEIVE}
          />
        ))
      ) : (
        <Text
          font="montserrat-medium"
          color={Colors.textDayTime}
          center
          style={{ paddingTop: 20 }}
        >
          {t('order.emptyOrderList')}
        </Text>
      )}
    </ScrollView>
  )
})

const renderTabBar = (
  props: SceneRendererProps & {
    navigationState: NavigationState<{
      key: string
      title: string
    }>
  }
) => (
  <TabBar
    {...props}
    indicatorStyle={{ backgroundColor: Colors.text }}
    style={{ backgroundColor: Colors.white }}
    bounces={false}
    pressColor={Colors.white}
    renderLabel={({ route, focused }) => (
      <Text
        font="montserrat-medium"
        color={Colors[focused ? 'text' : 'textDayTime']}
      >
        {route.title}
      </Text>
    )}
  />
)

const MyOrderScreen = ({ navigation }: RootStackScreenProps<'MyOrder'>) => {
  const { t } = useTranslation()
  const [tabIndex, setTabIndex] = useState<number>(0)
  const [routes] = useState([
    { key: 'pending', title: t('order.orderPlaced') },
    { key: 'paid', title: t('order.orderPaid') },
    { key: 'success', title: t('order.toReceive') },
  ])
  const [showPaymentMethodOnl, setShowPaymentMethodOnl] =
    useState<boolean>(false)
  const orderIdRef = useRef<string>('')
  const [createPaymentOrder, paymentOrderResult] =
    useCreateStripePaymentOrderMutation()

  const handlePressPay = useCallback(
    async ({ orderId, amount }: HandlePressPayProps) => {
      try {
        orderIdRef.current = orderId
        const resultCreatePaymentOrder = await createPaymentOrder({
          order_id: orderId,
          amount: Number(amount),
        }).unwrap()
        resultCreatePaymentOrder?.content && setShowPaymentMethodOnl(true)
      } catch (err) {
        showToastError({
          title: t('toast.failed'),
          message: err?.data?.message as string,
        })
      }
    },
    []
  )

  const handlePressNavigation = useCallback((orderId: string) => {
    navigation.navigate('OrderDetail', { orderId })
  }, [])

  const renderScene = SceneMap({
    pending: () => (
      <OrderPlaced
        t={t}
        onPress={handlePressNavigation}
        onPressToPay={handlePressPay}
      />
    ),
    paid: () => <OrderPaid t={t} onPress={handlePressNavigation} />,
    success: () => <ToReceive t={t} onPress={handlePressNavigation} />,
  })

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.bgGray }}>
      {paymentOrderResult?.isLoading && (
        <Center
          position="absolute"
          w={width_screen}
          h={height_screen}
          bgColor={Colors.bgSpinnerLight}
          zIndex={10}
        >
          <ActivityIndicator size="large" color={Colors.text} />
        </Center>
      )}
      <Box style={styles.containerView}>
        <HeaderProfileSetting
          title="profile.myPurchases"
          t={t}
          hideButton
          onPressBack={navigation.goBack}
        />
        <TabView
          navigationState={{ index: tabIndex, routes }}
          renderScene={renderScene}
          onIndexChange={setTabIndex}
          initialLayout={{ width: width_screen }}
          renderTabBar={renderTabBar}
        />
        {showPaymentMethodOnl && (
          <PaymentMethod
            t={t}
            onPressBack={() => setShowPaymentMethodOnl(false)}
            type="product"
            order_id={orderIdRef.current}
            createStripePayResult={paymentOrderResult?.data?.content}
            onSuccessPayment={(response) => {
              setShowPaymentMethodOnl(false)
            }}
          />
        )}
      </Box>
    </SafeAreaViewCustom>
  )
}

export default MyOrderScreen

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
