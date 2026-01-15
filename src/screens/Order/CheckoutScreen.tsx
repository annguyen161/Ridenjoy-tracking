import { useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, Platform, TouchableOpacity } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Box, Center, HStack, VStack } from 'native-base'
import Accordion from 'react-native-collapsible/Accordion'
import { useDispatch, useSelector } from 'react-redux'
import { Button, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from '../Profile/components/HeaderProfileSetting'
import { RootStackScreenProps } from '../../../@types/navigation'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { Check, GoBack } from '../../theme/svgs'
import { ItemCheckout } from './components/ItemCheckout'
import { useVoucherListByUserQuery } from '../../services/modules/profile'
import { formatCurrency } from '../../ultis/formatUtils'
import {
  useCreateStripePaymentOrderMutation,
  usePlaceOrderMutation,
} from '../../services/modules/order'
import {
  OrderResponseType,
  VariationType,
  VoucherType,
} from '../../../@types/type'
import { PaymentMethod } from '../Event/components/PaymentMethod'
import { showToastError } from '../../ultis/toastUtil'
import { accountSelector } from '../../store/selector/AccountSelector'
import { selfCollection } from '../../ultis/Array'
import { removeProduct } from '../../store/cart'
import { DiscountAmountType } from '../../ultis/constantUtil'
import { ModalLoginRequired } from '../Profile/components/ModalLoginRequired'

export enum SelfCollectionOrder {
  PICKUP = 'pickup',
  DELIVERY = 'delivery',
}

enum PaymentMethodType {
  ONLINE = 'online',
  OFFLINE = 'offline',
}

const CheckoutScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'Checkout'>) => {
  const { t } = useTranslation()
  const account = useSelector(accountSelector)
  const dispatch = useDispatch()
  const { data: dataVoucherListByUser, isLoading: isLoadingVoucherByUser } =
    useVoucherListByUserQuery()
  const [selectVoucher, setSelectVoucher] = useState<VoucherType | null>(null)
  const [showVoucher, setShowVoucher] = useState<number[]>([])
  const [selectPaymentMethod] = useState<PaymentMethodType>(
    PaymentMethodType.ONLINE
  )
  const [showPaymentMethodOnl, setShowPaymentMethodOnl] =
    useState<boolean>(false)
  const [openModalLoginRequired, setModalLoginRequired] =
    useState<boolean>(false)
  const totalPriceProduct = useMemo(() => {
    return route?.params?.cart?.reduce((total, product) => {
      return total + product?.price * product?.quantity
    }, 0)
  }, [])
  const [placeOrder, placeOrderResult] = usePlaceOrderMutation()
  const [createPaymentOrder, paymentOrderResult] =
    useCreateStripePaymentOrderMutation()
  const discountPrice = useMemo(() => {
    let price = 0

    if (selectVoucher?.discount_amount_type === DiscountAmountType.PERCENT) {
      const calPriceOnDiscountPercent =
        (selectVoucher?.discount_amount / 100) * totalPriceProduct
      price =
        calPriceOnDiscountPercent > selectVoucher?.max_discount_amount
          ? selectVoucher?.max_discount_amount
          : calPriceOnDiscountPercent
    } else if (
      selectVoucher?.discount_amount_type === DiscountAmountType.AMOUNT
    ) {
      price = selectVoucher?.discount_amount
    }

    return price
  }, [selectVoucher])

  useEffect(() => {
    const handleCreatePaymentOrderSuccess = async () => {
      const resultCreatePaymentOrder = await createPaymentOrder({
        order_id: placeOrderResult?.data?.content?.id as string,
        amount: placeOrderResult?.data?.content?.total_amount as number,
      }).unwrap()
      resultCreatePaymentOrder?.content && setShowPaymentMethodOnl(true)
    }

    if (placeOrderResult?.isSuccess) {
      route?.params?.fromCart &&
        dispatch(
          removeProduct({
            productIdList: route?.params?.cart?.map((item) => item?.tempId),
          })
        )
      handleCreatePaymentOrderSuccess()
    }
    if (placeOrderResult?.isError) {
      showToastError({
        title: t('toast.failed'),
        message:
          placeOrderResult?.error?.data?.errors?.[0]?.message ||
          placeOrderResult?.error?.data?.error,
      })
    }
  }, [placeOrderResult])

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
      {openModalLoginRequired && (
        <ModalLoginRequired
          open={openModalLoginRequired}
          onClose={() => setModalLoginRequired(false)}
          t={t}
          onOk={() => {
            setModalLoginRequired(false)
            navigation?.navigate('SignIn')
          }}
        />
      )}
      {placeOrderResult?.isLoading ||
        (paymentOrderResult?.isLoading && (
          <Center
            position="absolute"
            w={width_screen}
            h={height_screen}
            zIndex={1000}
            bgColor={Colors.bgSpinnerLight}
          >
            <ActivityIndicator size="large" color={Colors.text} />
          </Center>
        ))}
      <HeaderProfileSetting
        t={t}
        onPressBack={navigation.goBack}
        title={t('order.checkout').toUpperCase()}
        hideButton
      />
      <ScrollView bgColor={Colors.bgGray}>
        <VStack
          mt="5"
          bgColor={Colors.white}
          borderRadius={15 * scaleH}
          p="5"
          space="2.5"
        >
          <Text
            size={18}
            font="montserrat-bold"
            color={Colors.text}
            numberOfLines={1}
          >
            {account?.username}
          </Text>
        </VStack>
        <VStack
          bgColor={Colors.white}
          borderRadius={15 * scaleH}
          p="5"
          mt="1"
          space="5"
        >
          {route?.params?.cart?.map((item, index) => (
            <ItemCheckout
              key={index}
              product={item}
              divideItem={index !== route?.params?.cart?.length - 1}
              t={t}
            />
          ))}
        </VStack>
        <VStack
          bgColor={Colors.white}
          borderRadius={15 * scaleH}
          p="5"
          mt="4"
          space="5"
        >
          <Accordion
            sections={[t('order.usableVouchers')]}
            activeSections={showVoucher}
            renderHeader={(section) => (
              <HStack alignItems="center" justifyContent="space-between">
                <Text size={18} font="montserrat-bold" color={Colors.text}>
                  {section}
                </Text>
                <GoBack
                  transform={[
                    { rotate: showVoucher?.length ? '90deg' : '270deg' },
                  ]}
                />
              </HStack>
            )}
            renderContent={() => (
              <VStack mt="2" space="2.5">
                {isLoadingVoucherByUser ? (
                  <ActivityIndicator size="small" color={Colors.text} />
                ) : Number(
                    dataVoucherListByUser?.content?.vouchers?.filter(
                      (item) => totalPriceProduct >= item?.min_purchase
                    )?.length
                  ) > 0 ? (
                  dataVoucherListByUser?.content?.vouchers?.map(
                    (item, index) =>
                      totalPriceProduct >= item?.min_purchase && (
                        <TouchableOpacity
                          key={index}
                          disabled={selectVoucher?.id === item?.id}
                          onPress={() => setSelectVoucher(item)}
                        >
                          <HStack
                            bgColor={Colors.bgGray}
                            p="3"
                            borderRadius={12 * scaleH}
                            justifyContent="space-between"
                            alignItems="center"
                          >
                            <Text font="montserrat-medium" color={Colors.text}>
                              {item?.discount_amount_type ===
                              DiscountAmountType.PERCENT
                                ? t('myCoins.percentVoucher', {
                                    discount_amount: item?.discount_amount,
                                  })
                                : formatCurrency(item?.discount_amount)}{' '}
                              {t('myCoins.voucher')}
                            </Text>
                            {selectVoucher?.id === item?.id && (
                              <Check
                                viewBox="0 0 20 20"
                                width={20 * scaleH}
                                height={20 * scaleH}
                                fill={Colors.white}
                                colorCheck={Colors.green1000}
                              />
                            )}
                          </HStack>
                        </TouchableOpacity>
                      )
                  )
                ) : (
                  <Text font="montserrat-medium" color={Colors.textGrey} center>
                    {t('order.emptyVoucher')}
                  </Text>
                )}
              </VStack>
            )}
            onChange={setShowVoucher}
            underlayColor="transparent"
          />
        </VStack>
        <VStack
          bgColor={Colors.white}
          borderRadius={15 * scaleH}
          p="5"
          mt="4"
          space="2"
        >
          <Text size={18} font="montserrat-bold" color={Colors.text}>
            {t('order.selfCollection')}
          </Text>
          <Text font="montserrat-medium" color={Colors.text}>
            {selfCollection?.[0]?.name}
          </Text>
        </VStack>
        <HStack justifyContent="space-between" mt="5" mb={50 * scaleH}>
          <VStack space="1">
            <Text font="montserrat-medium" color={Colors.textGray}>
              {t('enjoy.currency', { price: totalPriceProduct })}
            </Text>
            <Text size={20} font="montserrat-medium" color={Colors.green1000}>
              {t('enjoy.currency', {
                price: totalPriceProduct - discountPrice,
              })}
            </Text>
          </VStack>
          <Button
            disabled={
              placeOrderResult?.isLoading || placeOrderResult?.isSuccess
            }
            title={t('button.buy')}
            colorTitle={Colors.white}
            width={165 * scaleW}
            height={55 * scaleH}
            customContainer={{
              backgroundColor: Colors.green1000,
              borderRadius: 10 * scaleH,
            }}
            onPress={() => {
              if (!account.token) {
                setModalLoginRequired(true)
              } else {
                placeOrder({
                  payment_method: selectPaymentMethod,
                  total_amount: totalPriceProduct - discountPrice,
                  items: route?.params?.cart?.map((item) => ({
                    product_id: item?.id,
                    quantity: item?.quantity,
                    variation: item?.variation?.length
                      ? item?.variation?.map(
                          (attribute: VariationType) =>
                            attribute?.selected_item?.id
                        )
                      : null,
                  })),
                  discount_used: discountPrice,
                  voucher_id: selectVoucher?.id,
                  shop_id: route?.params?.cart?.[0]?.shop?.id,
                })
              }
            }}
          />
        </HStack>
      </ScrollView>
      {showPaymentMethodOnl && (
        <PaymentMethod
          t={t}
          onPressBack={() => {
            setShowPaymentMethodOnl(false)
            navigation.goBack()
          }}
          type="product"
          order_id={placeOrderResult?.data?.content?.id}
          createStripePayResult={paymentOrderResult?.data?.content}
          onSuccessPayment={(response) =>
            navigation.replace('Order', {
              infoOrder: response as OrderResponseType,
            })
          }
        />
      )}
    </Box>
  )
}

export default CheckoutScreen
