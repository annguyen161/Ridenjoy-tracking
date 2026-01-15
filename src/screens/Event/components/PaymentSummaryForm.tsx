import React, { useState } from 'react'
import { View, Text, Box, VStack, HStack, Input } from 'native-base'
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native'
import { Colors } from '../../../theme/Variables'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../../ultis/Dimensions'
import { GoBack } from '../../../theme/svgs'
import { Button, Text as TextComponent } from '../../../components'
import { JoinChallengeResponse } from '../../../services/modules/event'
import { PromotionEventType } from '../../../../@types/type'
import { americaCurrency } from '../../../ultis/unitUtils'

type PaymentSummaryFormProps = {
  t: Function
  setShowPaymentForm: (value: boolean) => void
  data: JoinChallengeResponse['content']
  createStripePay: ({
    event_id,
    price,
  }: {
    event_id: string
    price: number
  }) => void
}

export const PaymentSummaryForm = ({
  t,
  setShowPaymentForm,
  data,
  createStripePay,
}: PaymentSummaryFormProps) => {
  const [promoCode, setPromoCode] = useState<string>('')
  const [totalPrice, setTotalPrice] = useState<number>(data?.amount)
  const [detailCode, setDetailCode] = useState<PromotionEventType | null>(null)
  const [errorCode, setErrorCode] = useState<string>('')

  const handleCheckPromoCode = () => {
    const result = data?.promotion?.find(
      (item) => item?.code === promoCode?.trim()
    )

    if (result) {
      setTotalPrice(
        result?.discount_type === 'percentage' 
        ? data?.amount - data?.amount * (result?.discount / 100) 
        : data?.amount - result?.discount)
      setDetailCode(result)
      setErrorCode('')
    } else {
      setPromoCode('')
      setErrorCode('error.notFoundPromoCode')
    }
  }

  return (
    <Box
      bgColor="white"
      position="absolute"
      height={height_screen}
      width={width_screen}
    >
      <TouchableOpacity
        onPress={() => setShowPaymentForm(false)}
        style={{
          flexDirection: 'row',
          height: 40 * scaleH,
          marginTop: (handleCheckOfOldDevice() ? 15 : 25) * scaleH,
        }}
      >
        <GoBack />
        <View width={11} />
        <Text color={Colors.black} size={20} fontWeight={'500'}>
          {t('home.events')}
        </Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text
          color={Colors.black}
          fontSize={20}
          fontWeight={'bold'}
          width={200}
        >
          {t('challengeForm.paymentSummary')}
        </Text>
        <VStack mt="2.5" space="2.5">
          <HStack
            justifyContent="space-between"
            width={width_screen - 40}
            alignItems="center"
          >
            <TextComponent
              font="montserrat-medium"
              size={14}
              color={Colors.text}
            >
              {t('challengeForm.item')}
            </TextComponent>
            <HStack justifyContent="center" width={100 * scaleW}>
              <TextComponent
                font="montserrat-medium"
                size={14}
                color={Colors.text}
              >
                {t('challengeForm.subTotal')}
              </TextComponent>
            </HStack>
          </HStack>
          <Box height={0.5} bgColor={Colors.text} w={width_screen - 40} />
          <HStack
            justifyContent="space-between"
            width={width_screen - 40}
            alignItems="center"
          >
            <TextComponent
              font="montserrat-medium"
              color={Colors.text}
              maxWidth={200 * scaleW}
              size={14}
            >
              {data?.option_name}
            </TextComponent>
            <HStack justifyContent="center" width={100 * scaleW}>
              <TextComponent
                size={14}
                font="montserrat-medium"
                color={Colors.text}
              >
                {data?.amount}
              </TextComponent>
            </HStack>
          </HStack>
          {detailCode && (
            <HStack
              justifyContent="space-between"
              width={width_screen - 40}
              alignItems="center"
            >
              <TextComponent
                font="montserrat-medium"
                color={Colors.text}
                maxWidth={200 * scaleW}
                size={14}
              >
                {t('enjoy.discount')} {detailCode?.discount}
                {detailCode?.discount_type === 'percentage'
                  ? '%'
                  : americaCurrency}
              </TextComponent>
              <HStack justifyContent="center" width={100 * scaleW}>
                <TextComponent
                  size={14}
                  font="montserrat-medium"
                  color={Colors.text}
                >
                  -{detailCode?.discount_type === 'percentage' 
                    ? data?.amount * (detailCode?.discount / 100) 
                    : detailCode?.discount}
                </TextComponent>
              </HStack>
            </HStack>
          )}
          <Box alignItems="flex-end" w={width_screen - 40} mt="2">
            <TextComponent font="montserrat-medium" color={Colors.text}>
              {t('challengeForm.pricesInclusiveOfGST')}
            </TextComponent>
          </Box>
          <Box height={0.5} bgColor={Colors.text} w={width_screen - 40} />
          <TextComponent font="montserrat-medium" color={Colors.text}>
            {t('challengeForm.promoCode')}
          </TextComponent>
          <HStack
            alignItems="center"
            justifyContent="space-between"
            width={width_screen - 40}
          >
            <Input
              w={260 * scaleW}
              h={40 * scaleH}
              backgroundColor="transparent"
              focusOutlineColor={Colors.grey800}
              borderColor={Colors.grey800}
              value={promoCode}
              onChangeText={setPromoCode}
            />
            <Button
              title={t('button.apply')}
              colorTitle={Colors.white}
              titleSize={14}
              width={100 * scaleW}
              height={40 * scaleH}
              customContainer={{
                backgroundColor: Colors.green1000,
                borderRadius: 10,
              }}
              onPress={handleCheckPromoCode}
            />
          </HStack>
          {errorCode && (
            <TextComponent
              size={14}
              font="montserrat-medium"
              color={Colors.red1000}
            >
              {t(errorCode)}
            </TextComponent>
          )}
          <HStack
            justifyContent="flex-end"
            w={width_screen - 40}
            mt="2"
            space="12"
            pr="2.5"
          >
            <TextComponent font="montserrat-medium" color={Colors.text}>
              {t('challengeForm.total')}
            </TextComponent>
            <TextComponent font="montserrat-medium" color={Colors.text}>
              {totalPrice}
            </TextComponent>
          </HStack>
        </VStack>
      </ScrollView>
      <Button
        title={t('button.makePayment')}
        colorTitle={Colors.white}
        width={width_screen - 40}
        customContainer={styles.buttonPayment}
        onPress={() =>
          createStripePay({ event_id: data?.event_id, price: totalPrice })
        }
      />
    </Box>
  )
}

const styles = StyleSheet.create({
  buttonPayment: {
    backgroundColor: Colors.green1000,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    position: 'absolute',
    bottom: 70 * scaleH,
  },
})
