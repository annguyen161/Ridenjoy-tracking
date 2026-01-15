import {
  ActivityIndicator,
  Image,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { useTranslation } from 'react-i18next'
import { Box, Center, HStack, VStack } from 'native-base'
import { useSelector } from 'react-redux'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import {
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { formatCurrency } from '../../ultis/formatUtils'
import {
  useBuyVoucherMutation,
  useVoucherListByUserQuery,
  useVoucherListQuery,
} from '../../services/modules/profile'
import { accountSelector } from '../../store/selector/AccountSelector'
import { ModalGetVoucher } from './components/ModalGetVoucher'
import { ModalBuyVoucherSuccess } from './components/ModalBuyVoucherSuccess'
import { useEffect, useRef, useState } from 'react'
import { VoucherType } from '../../../@types/type'
import { showToastError, showToastInfo } from '../../ultis/toastUtil'
import { DiscountAmountType } from '../../ultis/constantUtil'

const MyCoinsScreen = ({ navigation }: RootStackScreenProps<'MyCoins'>) => {
  const { t } = useTranslation()
  const { data: dataVoucherList, isFetching: isFetchingVoucherList } =
    useVoucherListQuery()
  const { data: dataVoucherListByUser, isLoading: isLoadingVoucherByUser } =
    useVoucherListByUserQuery()
  const [buyVoucher, buyVoucherResult] = useBuyVoucherMutation()
  const [openModalBuyVoucher, setModalBuyVoucher] = useState<boolean>(false)
  const [openModalBuySuccess, setModalBuySuccess] = useState<boolean>(false)
  const voucherRef = useRef<VoucherType | null>(null)
  const account = useSelector(accountSelector)

  useEffect(() => {
    if (
      buyVoucherResult.isSuccess &&
      Boolean(buyVoucherResult?.data?.errors?.message)
    ) {
      // not enough coins
      showToastInfo({
        title: t('toast.info'),
        message: buyVoucherResult?.data?.errors?.message,
      })
    } else if (buyVoucherResult.isSuccess) {
      setModalBuySuccess(true)
    } else if (buyVoucherResult.isError) {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorBuyVoucher'),
      })
    }
  }, [buyVoucherResult])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      {buyVoucherResult.isLoading && (
        <Center
          position="absolute"
          h={height_screen}
          w={width_screen}
          bgColor={Colors.bgSpinnerLight}
          zIndex={100}
        >
          <ActivityIndicator size="large" color={Colors.text} />
        </Center>
      )}
      <HeaderProfileSetting
        hideButton
        t={t}
        title="profile.myJcoins"
        onPressBack={navigation.goBack}
      />
      <ScrollView bgColor={Colors.bgGray}>
        <ImageBackground
          source={require('../../theme/assets/images/bgMyCoins.png')}
          style={styles.myCoins}
        >
          <Text font="montserrat-bold" color={Colors.white} size={20}>
            {t('profile.myJcoins')}
          </Text>
          <HStack>
            <Text font="montserrat-medium" color={Colors.white} size={20}>
              {t('myCoins.balance', { balance: account?.j_coin ?? 0 })}
            </Text>
          </HStack>
        </ImageBackground>
        <Text size={18} font="montserrat-bold" color={Colors.text}>
          {t('myCoins.voucherRedeem')}:
        </Text>
        <Box
          width="100%"
          height="1px"
          mt="1"
          backgroundColor={Colors.greyBorder}
        />
        {isLoadingVoucherByUser ? (
          <Center py="6">
            <ActivityIndicator size="large" color={Colors.grey400} />
          </Center>
        ) : !Boolean(dataVoucherListByUser?.content?.vouchers?.length) ? (
          <Text color={Colors.vouchers} center style={{ paddingVertical: 24 }}>
            {t('myCoins.emptyVouchers')}
          </Text>
        ) : (
          <VStack space="6" py="6">
            {dataVoucherListByUser?.content?.vouchers?.map((item, index) => (
              <ImageBackground
                key={index}
                source={require('../../theme/assets/images/bgVoucherActive.png')}
                style={styles.voucher}
              >
                <Box
                  ml="6"
                  mt={
                    item?.discount_amount_type === DiscountAmountType.PERCENT
                      ? '0.5'
                      : '2'
                  }
                  flex={1}
                >
                  <Text color={Colors.white} font="montserrat-bold" size={26}>
                    {item?.discount_amount_type === 'percent'
                      ? t('myCoins.percentVoucher', {
                          discount_amount: item?.discount_amount,
                        })
                      : formatCurrency(item?.discount_amount)}{' '}
                    {t('myCoins.voucher')}
                  </Text>
                  <Text font="montserrat-bold" color={Colors.white}>
                    {t('myCoins.minCoinPurchase', {
                      coin: formatCurrency(item?.min_purchase),
                    })}
                  </Text>
                  {item?.discount_amount_type ===
                    DiscountAmountType.PERCENT && (
                    <Text font="montserrat-bold" color={Colors.white}>
                      {t('myCoins.maxDiscount', {
                        price: formatCurrency(item?.max_discount_amount),
                      })}
                    </Text>
                  )}
                  <HStack
                    marginTop="auto"
                    justifyContent="space-between"
                    pr="3"
                  >
                    <Text
                      marginBottom={10 * scaleH}
                      color={Colors.white}
                      font="montserrat-medium"
                      numberOfLines={1}
                      maxWidth={330 * scaleW}
                    >
                      {item?.description}
                    </Text>
                    <Text
                      marginBottom={10 * scaleH}
                      color={Colors.white}
                      font="montserrat-medium"
                      numberOfLines={1}
                    >
                      x{item?.quantity ?? 1}
                    </Text>
                  </HStack>
                </Box>
              </ImageBackground>
            ))}
          </VStack>
        )}
        <Text size={18} font="montserrat-bold" color={Colors.text}>
          {t('myCoins.redemption')}:
        </Text>
        <Box
          width="100%"
          height="1px"
          mt="1"
          backgroundColor={Colors.greyBorder}
        />
        <VStack space="6" py="5">
          {isFetchingVoucherList
            ? Array.from({ length: 5 }).map((_, index) => (
                <Image
                  key={index}
                  source={require('../../theme/assets/images/bgVoucher.png')}
                  style={{ width: '100%', height: 125 * scaleH }}
                />
              ))
            : dataVoucherList?.content?.map((item) => (
                <ImageBackground
                  key={item?.id}
                  source={require('../../theme/assets/images/bgVoucher.png')}
                  style={styles.voucher}
                >
                  <Box
                    ml="6"
                    mt={
                      item?.discount_amount_type === DiscountAmountType.PERCENT
                        ? '0.5'
                        : '2'
                    }
                    flex={1}
                  >
                    <HStack justifyContent="space-between" alignItems="center">
                      <Text
                        color={Colors.green700}
                        font="montserrat-bold"
                        size={26}
                      >
                        {item?.discount_amount_type === 'percent'
                          ? t('myCoins.percentVoucher', {
                              discount_amount: item?.discount_amount,
                            })
                          : formatCurrency(item?.discount_amount)}{' '}
                        {t('myCoins.voucher')}
                        {'\n'}
                        <Text>
                          {t('myCoins.minCoinPurchase', {
                            coin: formatCurrency(item?.min_purchase),
                          })}
                        </Text>
                        {'\n'}
                        {item?.discount_amount_type ===
                          DiscountAmountType.PERCENT && (
                          <Text>
                            {t('myCoins.maxDiscount', {
                              price: formatCurrency(item?.max_discount_amount),
                            })}
                          </Text>
                        )}
                      </Text>
                      <TouchableOpacity
                        disabled={Number(account?.j_coin) < item?.price}
                        style={{
                          ...styles.buttonGetVoucher,
                          borderColor:
                            Number(account?.j_coin) >= item?.price
                              ? Colors.red600
                              : Colors.grey200,
                          marginBottom:
                            item?.discount_amount_type ===
                            DiscountAmountType.PERCENT
                              ? 0
                              : 20 * scaleH,
                        }}
                        onPress={() => {
                          voucherRef.current = item
                          setModalBuyVoucher(true)
                        }}
                      >
                        <Text
                          font="montserrat-medium"
                          color={
                            Number(account?.j_coin) >= item?.price
                              ? Colors.red600
                              : Colors.grey200
                          }
                          uppercase
                        >
                          {t('myCoins.get')}
                        </Text>
                      </TouchableOpacity>
                    </HStack>
                    <Text
                      marginTop="auto"
                      marginBottom={10 * scaleH}
                      font="normal"
                      color={Colors.text}
                      numberOfLines={1}
                    >
                      {t('myCoins.needJCoins', { coin: item?.price })}
                    </Text>
                  </Box>
                </ImageBackground>
              ))}
        </VStack>
      </ScrollView>
      {openModalBuyVoucher && (
        <ModalGetVoucher
          t={t}
          open={openModalBuyVoucher}
          data={voucherRef.current as VoucherType}
          onClose={() => {
            if (Number(account?.j_coin) >= Number(voucherRef.current?.price)) {
              buyVoucher({
                discount_id: voucherRef.current?.id as string,
                quantity: 1,
              })
            } else {
              showToastInfo({
                title: t('toast.info'),
                message: t('myCoins.notEnoughtCoin'),
              })
            }
            setModalBuyVoucher(false)
          }}
        />
      )}
      {openModalBuySuccess && (
        <ModalBuyVoucherSuccess
          t={t}
          onClose={() => {
            setModalBuySuccess(false)
            voucherRef.current = null
          }}
          data={voucherRef.current as VoucherType}
        />
      )}
    </SafeAreaViewCustom>
  )
}

export default MyCoinsScreen

const styles = StyleSheet.create({
  buttonGetVoucher: {
    borderWidth: 1 * scaleH,
    paddingVertical: 4 * scaleH,
    paddingHorizontal: 14 * scaleW,
    borderRadius: 5 * scaleH,
    marginRight: 10 * scaleW,
  },
  myCoins: {
    width: 210 * scaleW,
    height: 70 * scaleH,
    justifyContent: 'center',
    paddingLeft: 16 * scaleW,
    marginBottom: 27 * scaleH,
    marginTop: 20 * scaleH,
  },
  voucher: {
    width: '100%',
    height: 135 * scaleH,
  },
})
