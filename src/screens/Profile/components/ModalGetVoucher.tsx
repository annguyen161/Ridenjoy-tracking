import React from 'react'
import { Center, VStack } from 'native-base'
import { Button, ModalCustom, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { VoucherType } from '../../../../@types/type'
import { formatCurrency } from '../../../ultis/formatUtils'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { DiscountAmountType } from '../../../ultis/constantUtil'

type ModalGetVoucherProps = {
  t: Function
  data: VoucherType
  open: boolean
  onClose: () => void
}

export const ModalGetVoucher = ({
  t,
  data,
  open,
  onClose,
}: ModalGetVoucherProps) => {
  return (
    <ModalCustom open={open} onClose={onClose}>
      <Center>
        <Text size={20} font="montserrat-bold" color={Colors.text} center>
          {t('myCoins.exchangeJcoinForVoucher')}
        </Text>
        <VStack alignSelf="flex-start" mt="5" px="4" space="5">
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
          <Text
            marginTop="auto"
            marginBottom={10 * scaleH}
            font="montserrat-medium"
            color={Colors.text}
            numberOfLines={1}
          >
            {t('myCoins.needJCoins', { coin: data?.price })}
          </Text>
          <Button
            colorTitle={Colors.white}
            title={t('button.submit')}
            customContainer={{
              backgroundColor: Colors.green1000,
              borderRadius: 20 * scaleW,
              height: 55 * scaleH,
            }}
            onPress={onClose}
          />
        </VStack>
      </Center>
    </ModalCustom>
  )
}
