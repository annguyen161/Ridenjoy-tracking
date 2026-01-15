import React from 'react'
import {
  ImageBackground,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { Box, Center, HStack, VStack } from 'native-base'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  width_screen,
} from '../../../ultis/Dimensions'
import { GoBack } from '../../../theme/svgs'
import { SafeAreaViewCustom, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { formatCurrency } from '../../../ultis/formatUtils'
import { VoucherType } from '../../../../@types/type'
import { DiscountAmountType } from '../../../ultis/constantUtil'

export type ModalBuyVoucherSuccessProps = {
  t: Function
  onClose: () => void
  data: VoucherType
}

export const ModalBuyVoucherSuccess = ({
  onClose,
  t,
  data,
}: ModalBuyVoucherSuccessProps) => {
  return (
    <SafeAreaViewCustom styleView={styles.container}>
      <Box
        px="4"
        pt={Platform.select({
          android: 0,
          ios: (handleCheckOfOldDevice() ? 0 : 20) * scaleH,
        })}
      >
        <HStack
          mt={Platform.select({
            android: 20 * scaleH,
            ios: 40 * scaleH,
          })}
        >
          <TouchableOpacity onPress={onClose}>
            <HStack space="3" alignItems="center">
              <GoBack />
              <Text font="montserrat-medium" size={22} color={Colors.text}>
                {t('button.back')}
              </Text>
            </HStack>
          </TouchableOpacity>
        </HStack>
        <Center mt="16">
          <Text size={22} font="montserrat-bold" color={Colors.text}>
            {t('myCoins.congratulations')}
          </Text>
        </Center>
        <Box bgColor="white" shadow={3} mt="8">
          <ImageBackground
            source={require('../../../theme/assets/images/bgVoucher.png')}
            style={{
              width: '100%',
              height: 135 * scaleH,
            }}
          >
            <VStack
              ml="6"
              mt={
                data?.discount_amount_type === DiscountAmountType.PERCENT
                  ? '0.5'
                  : '2'
              }
            >
              <Text color={Colors.green700} font="montserrat-bold" size={26}>
                {data?.discount_amount_type === 'percent'
                  ? t('myCoins.percentVoucher', {
                      discount_amount: data?.discount_amount,
                    })
                  : formatCurrency(data?.discount_amount)}{' '}
                {t('myCoins.voucher')}
                {'\n'}
                <Text>
                  {t('myCoins.minCoinPurchase', {
                    coin: formatCurrency(data?.min_purchase),
                  })}
                </Text>
                {'\n'}
                {data?.discount_amount_type === DiscountAmountType.PERCENT && (
                  <Text>
                    {t('myCoins.maxDiscount', {
                      price: formatCurrency(data?.max_discount_amount),
                    })}
                  </Text>
                )}
              </Text>
            </VStack>
            <Text
              marginTop="auto"
              marginBottom={10 * scaleH}
              marginLeft={24}
              font="normal"
              color={Colors.text}
              numberOfLines={1}
            >
              {t('myCoins.youJustRedeemedJCoin', { coins: data?.price })}
            </Text>
          </ImageBackground>
        </Box>
      </Box>
    </SafeAreaViewCustom>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    position: 'absolute',
    zIndex: 3000,
    width: width_screen,
    height: height_screen,
  },
})
