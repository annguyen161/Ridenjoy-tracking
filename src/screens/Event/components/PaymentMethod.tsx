import React, { useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native'
import {
  useStripe,
  isApplePaySupported,
  presentApplePay,
  confirmApplePayPayment,
} from '@stripe/stripe-react-native'
import { Box, Center, HStack, VStack } from 'native-base'
import { Button, ScrollView, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { HeaderProfileSetting } from '../../Profile/components/HeaderProfileSetting'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  width_screen,
} from '../../../ultis/Dimensions'
import { paymentMethodList } from '../../../ultis/Array'
import {
  ApplePay,
  Check,
  GooglePay,
  PayNowIcon,
  StripeIcon,
} from '../../../theme/svgs'
import {
  useHcaptchaMutation,
  useVerifyPaymentMutation,
} from '../../../services/modules/event'
import { showToastError } from '../../../ultis/toastUtil'
import { UserInfomation } from '../JoinChallengesForm'
import {
  SendPaymentMethodType,
  merchantName,
} from '../../../ultis/constantUtil'
import { useVerifyPaymentOrderMutation } from '../../../services/modules/order'
import { usdCurrency } from '../../../ultis/unitUtils'
import { OrderResponseType } from '../../../../@types/type'
import QRCode from 'react-native-qrcode-svg'
import { captureRef } from 'react-native-view-shot'
import RNFS from 'react-native-fs'
import { useSelector } from 'react-redux'
import { accountSelector } from '../../../store/selector/AccountSelector'
import { CardIcon } from '../../../theme/svgs/CardIcon'
import ConfirmHcaptcha from '@hcaptcha/react-native-hcaptcha'

type PaymentMethodProps = {
  t: Function
  onPressBack: () => void
  event_id?: string
  order_id?: string
  informationUser?: Partial<UserInfomation> & { category_events: string }
  onSuccessPayment: (value?: OrderResponseType) => void
  createStripePayResult?: {
    client_secret: string
    amount: number
  }
  type: 'product' | 'event'
}

export enum PaymentMethodType {
  Stripe = 'stripe',
  GooglePay = 'google_pay',
  ApplePay = 'apple_pay',
  PayNow = 'paynow',
}

type ItemPaymentProps = {
  item: (typeof paymentMethodList)[0]
  choose: boolean
  onChoose: () => void
}

const ItemPayment = ({ item, choose, onChoose }: ItemPaymentProps) => {
  return (
    <Pressable onPress={onChoose}>
      <HStack
        justifyContent="space-between"
        alignItems="center"
        bgColor="white"
        px="5"
        py="3"
        borderRadius={12}
      >
        <HStack alignItems="center" space="5">
          {
            {
              stripe: <CardIcon />,
              google_pay: <GooglePay />,
              apple_pay: <ApplePay />,
              paynow: <PayNowIcon />,
            }[item?.type]
          }
          <Text size={20} font="montserrat-medium" color={Colors.text}>
            {item?.title}
          </Text>
        </HStack>
        {choose && <Check />}
      </HStack>
    </Pressable>
  )
}

export const PaymentMethod = ({
  t,
  onPressBack,
  event_id,
  order_id,
  informationUser,
  onSuccessPayment,
  createStripePayResult,
  type,
}: PaymentMethodProps) => {
  const account = useSelector(accountSelector)
  const qrCodeRef = useRef(null)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>(
    paymentMethodList?.[0]?.type
  )
  const [paymentList, setPaymentList] =
    useState<typeof paymentMethodList>(paymentMethodList)
  const [verifyPayment, verifyPaymentResult] = useVerifyPaymentMutation()
  const [verifyPaymentOrder, verifyPaymentOrderResult] =
    useVerifyPaymentOrderMutation()
  const [verifyCaptcha] = useHcaptchaMutation()
  const [hiddenCaptcha, setHiddenCaptcha] = useState<boolean>(true)
  const [verifyCaptchaSuccess, setVerifyCaptchaSuccess] =
    useState<boolean>(false)
  const captchaFormRef = useRef<ConfirmHcaptcha>(null)

  const onMessage = async (event: any) => {
    if (event?.nativeEvent?.data) {
      const data = event.nativeEvent.data

      if (data === 'open') return

      if (['cancel', 'error', 'expired'].includes(data)) {
        setHiddenCaptcha(true)
        captchaFormRef.current?.hide()
      } else {
        const result = await verifyCaptcha({ token: data }).unwrap()
        captchaFormRef.current?.hide()

        if (result?.content?.success) {
          setVerifyCaptchaSuccess(true)
          setTimeout(() => {
            handleOpenPayment()
          }, 1000)
        }
      }
    }
  }

  const handleOpenPayment = async () => {
    switch (paymentMethod) {
      case PaymentMethodType.Stripe:
        await handlePayment()
        break
      case PaymentMethodType.GooglePay:
        await handleGooglePay()
        break
      case PaymentMethodType.ApplePay:
        await handleApplePay()
        break
      case PaymentMethodType.PayNow:
        await handlePayNow()
        break
      default:
        break
    }
  }

  useEffect(() => {
    if (!hiddenCaptcha) {
      captchaFormRef.current?.show()
    }
  }, [hiddenCaptcha])

  const generateQrCodeBase64 = async (qrCodeRef: any) => {
    const uri = await captureRef(qrCodeRef, {
      format: 'png',
      quality: 0.8,
    })
    const qrCodeBase64 = await RNFS.readFile(uri, 'base64')
    return qrCodeBase64
  }

  const createFormData = (
    order_id: string,
    amount: number,
    client_secret: string,
    qrCodeBase64: string
  ) => {
    const formData = new FormData()
    formData.append('order_id', order_id)
    formData.append('amount', String(amount))
    formData.append('payment_intent_id', client_secret.split('_secret_')[0])
    formData.append('payment_method', SendPaymentMethodType.CARD)
    formData.append('qr_code', {
      uri: `data:image/png;base64,${qrCodeBase64}`,
      type: 'image/png',
      name: 'qr-code.png',
    })
    return formData
  }

  const {
    initPaymentSheet,
    initGooglePay,
    presentPaymentSheet,
    isGooglePaySupported,
    presentGooglePay,
  } = useStripe()

  useEffect(() => {
    if (verifyPaymentResult?.isSuccess || verifyPaymentOrderResult?.isSuccess) {
      onSuccessPayment(verifyPaymentOrderResult?.data?.content)
    }
    if (verifyPaymentResult?.isError || verifyPaymentOrderResult?.isError) {
      showToastError({
        title: t('toast.failed'),
        message:
          verifyPaymentResult?.error?.data?.errors?.[0]?.message ||
          verifyPaymentOrderResult?.error?.data?.errors?.[0]?.message,
      })
    }
  }, [verifyPaymentResult, verifyPaymentOrderResult])

  useEffect(() => {
    initialisePaymentSheet()
    const handleCheckGooglePaySupport = async () => {
      try {
        const check = await isGooglePaySupported()
        if (!check || Platform.OS === 'ios') {
          setPaymentList((prev) =>
            prev?.filter((item) => item?.type !== PaymentMethodType.GooglePay)
          )
        }
      } catch {
        setPaymentList((prev) =>
          prev?.filter((item) => item?.type !== PaymentMethodType.GooglePay)
        )
      }
    }
    const handleCheckApplePaySupport = async () => {
      try {
        const check = await isApplePaySupported()
        if (!check || Platform.OS === 'android') {
          setPaymentList((prev) =>
            prev?.filter((item) => item?.type !== PaymentMethodType.ApplePay)
          )
        }
      } catch {
        setPaymentList((prev) =>
          prev?.filter((item) => item?.type !== PaymentMethodType.ApplePay)
        )
      }
    }
    handleCheckGooglePaySupport()
    handleCheckApplePaySupport()
  }, [])

  const handlePayment = async () => {
    try {
      const statusPayment = await presentPaymentSheet()

      if (!statusPayment?.error) {
        const qrCodeBase64 = await generateQrCodeBase64(qrCodeRef)

        if (type === 'event' && event_id && informationUser) {
          verifyPayment({
            event_id: event_id,
            payment_intent_id: createStripePayResult?.client_secret?.split(
              '_secret_'
            )?.[0] as string,
            ...informationUser,
          })
        } else if (type === 'product' && order_id) {
          const formData = createFormData(
            order_id,
            createStripePayResult?.amount,
            createStripePayResult?.client_secret,
            qrCodeBase64
          )
          verifyPaymentOrder(formData)
        }
      } else {
        if (statusPayment?.error?.code !== 'Canceled') {
          showToastError({
            title: t('toast.failed'),
            message: statusPayment?.error?.message,
          })
        }
      }
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorPaymentMethodStripe'),
      })
    }
  }

  const handleGooglePay = async () => {
    try {
      const statusPayment = await presentGooglePay({
        clientSecret: createStripePayResult?.client_secret as string,
        currencyCode: 'USD',
      })
      if (!statusPayment?.error) {
        const qrCodeBase64 = await generateQrCodeBase64(qrCodeRef)

        if (type === 'event' && event_id && informationUser) {
          verifyPayment({
            event_id: event_id,
            payment_intent_id: createStripePayResult?.client_secret?.split(
              '_secret_'
            )?.[0] as string,
            ...informationUser,
          })
        } else if (type === 'product' && order_id) {
          const formData = createFormData(
            order_id,
            createStripePayResult?.amount,
            createStripePayResult?.client_secret,
            qrCodeBase64
          )
          verifyPaymentOrder(formData)
        }
      } else {
        statusPayment?.error?.code !== 'Canceled' &&
          showToastError({
            title: t('toast.failed'),
            message: statusPayment?.error?.message,
          })
      }
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorPaymentMethodGooglePay'),
      })
    }
  }

  const initialisePaymentSheet = async () => {
    await initPaymentSheet({
      merchantDisplayName: merchantName,
      paymentIntentClientSecret: createStripePayResult?.client_secret as string,
      allowsDelayedPaymentMethods: true,
    })

    await initGooglePay({
      testEnv: true,
      merchantName: merchantName,
      countryCode: 'US',
    })
  }

  const handleApplePay = async () => {
    try {
      const connectToApplePay = await presentApplePay({
        currency: usdCurrency,
        country: 'US',
        cartItems: [
          {
            label: 'MOVE&JOY',
            amount: String(createStripePayResult?.amount),
            paymentType: 'Immediate',
          },
        ],
      })
      if (!connectToApplePay?.error) {
        const statusPayment = await confirmApplePayPayment(
          createStripePayResult?.client_secret as string
        )
        if (!statusPayment?.error) {
          const qrCodeBase64 = await generateQrCodeBase64(qrCodeRef)

          if (type === 'event' && event_id && informationUser) {
            verifyPayment({
              event_id: event_id,
              payment_intent_id: createStripePayResult?.client_secret?.split(
                '_secret_'
              )?.[0] as string,
              ...informationUser,
            })
          } else if (type === 'product' && order_id) {
            const formData = createFormData(
              order_id,
              createStripePayResult?.amount,
              createStripePayResult?.client_secret,
              qrCodeBase64
            )
            verifyPaymentOrder(formData)
          }
        } else {
          statusPayment?.error?.code !== 'Canceled' &&
            showToastError({
              title: t('toast.failed'),
              message: statusPayment?.error?.message,
            })
        }
      }
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorPaymentMethodApplePay'),
      })
    }
  }

  const handlePayNow = async () => {
    const qrCodeBase64 = await generateQrCodeBase64(qrCodeRef)

    if (type === 'event' && event_id && informationUser) {
      verifyPayment({
        event_id: event_id,
        payment_intent_id: createStripePayResult?.client_secret?.split(
          '_secret_'
        )?.[0] as string,
        ...informationUser,
      })
    } else if (type === 'product' && order_id) {
      const formData = createFormData(
        order_id,
        createStripePayResult?.amount,
        createStripePayResult?.client_secret,
        qrCodeBase64
      )
      verifyPaymentOrder(formData)
    }
  }

  const handlePress = async () => {
    try {
      if (verifyCaptchaSuccess) {
        await handleOpenPayment()
      } else {
        setHiddenCaptcha(false)
      }
    } catch (error) {}
  }

  return (
    <Box style={styles.containerView}>
      <View style={{ position: 'absolute', top: -9999 }}>
        <QRCode
          value={`od_${order_id}_${account?.id}`}
          size={150 * scaleH}
          getRef={(c) => (qrCodeRef.current = c)}
        />
      </View>
      {verifyPaymentResult?.isLoading ||
        (verifyPaymentOrderResult?.isLoading && (
          <Center style={styles.loading}>
            <ActivityIndicator
              size={'large'}
              color={Colors.circleButtonColor}
            />
          </Center>
        ))}
      <HeaderProfileSetting
        hideButton
        t={t}
        title="challengeForm.pay"
        onPressBack={onPressBack}
      />
      <ScrollView bgColor={Colors.bgGray} flex={1}>
        <Text
          size={20}
          font="montserrat-bold"
          color={Colors.text}
          marginTop={20 * scaleH}
        >
          {t('challengeForm.chooseYourPaymentMethod')}
        </Text>
        <VStack space="5" mt="5">
          {paymentList?.map((item) => (
            <ItemPayment
              key={item?.id}
              item={item}
              onChoose={() => setPaymentMethod(item?.type)}
              choose={paymentMethod === item?.type}
            />
          ))}
        </VStack>
      </ScrollView>

      <Button
        disabled={verifyPaymentResult?.isLoading}
        title={t('home.continue')}
        colorTitle={Colors.white}
        width={width_screen - 40}
        customContainer={styles.buttonPayment}
        onPress={handlePress}
      />

      {!hiddenCaptcha && (
        <ConfirmHcaptcha
          ref={captchaFormRef}
          siteKey={process.env.SITEKEY_HCAPTCHA}
          baseUrl={process.env.HCAPTCHA}
          languageCode="en"
          onMessage={onMessage}
          size="invisible"
        />
      )}
    </Box>
  )
}

const styles = StyleSheet.create({
  containerView: {
    backgroundColor: Colors.white,
    position: 'absolute',
    width: width_screen,
    height: height_screen,
    paddingTop:
      (Platform.OS === 'ios' ? (handleCheckOfOldDevice() ? 45 : 60) : 30) *
      scaleH,
  },
  buttonPayment: {
    backgroundColor: Colors.green1000,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    position: 'absolute',
    bottom: Platform.select({ ios: 40 * scaleH, android: 15 * scaleH }),
    left: 20,
  },
  loading: {
    backgroundColor: Colors.bgSpinnerLight,
    position: 'absolute',
    width: width_screen,
    height: height_screen,
    zIndex: 2000,
  },
})
