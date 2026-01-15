import React, { useCallback, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { TouchableOpacity } from 'react-native'
import { HStack, Box, VStack, Pressable, Divider } from 'native-base'
import { useSelector } from 'react-redux'
import { ScrollView as ScrollViewGesture } from 'react-native-gesture-handler'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { SearchIcon } from '../../theme/svgs'
import { accountSelector } from '../../store/selector/AccountSelector'
import { JoyStopsTab } from './components/JoyStopsTab'
import { scaleH, scaleW, width_screen } from '../../ultis/Dimensions'
import { useTotalCouponAndVoucherOfUserQuery } from '../../services/modules/enjoy'
import { JCoin } from '../../theme/svgs/JCoin'
import { JoyStop } from '../../theme/svgs/JoyStop'

type HeaderEnjoy = {
  t: Function
  onPress: () => void
}

export type valueScrollType = {
  value: number
  position: 'goUp' | 'goDown'
}

const HeaderEnjoy = ({ t, onPress }: HeaderEnjoy) => {
  return (
    <Pressable p="4" onPress={onPress}>
      <HStack
        alignItems="center"
        space="2.5"
        borderWidth={1}
        px="2.5"
        pb="2"
        pt="3"
        borderColor={Colors.grey800}
      >
        <SearchIcon fill={Colors.text} />
        <Text font="montserrat-medium" color={Colors.textGray}>
          {t('shareJoy.searchPeople')}
        </Text>
      </HStack>
    </Pressable>
  )
}

const EnjoyScreen = ({ route, navigation }: RootStackScreenProps<'Enjoy'>) => {
  const { t } = useTranslation()
  const { data: dataTotalCouponAndVoucher } =
    useTotalCouponAndVoucherOfUserQuery()
  const account = useSelector(accountSelector)
  const scrollRef = useRef<ScrollViewGesture>(null)
  const valueScrollStop = useRef<valueScrollType>({
    value: 0,
    position: 'goDown',
  })
  const reValueScroll = useRef<number>(0)
  const positionBottomBarRef = useRef<'goUp' | 'goDown'>('goDown')

  const onScroll = useCallback((e: any) => {
    let contentOffsetY = e.nativeEvent.contentOffset.y
    if (
      contentOffsetY > reValueScroll.current + 20 &&
      positionBottomBarRef.current === 'goDown'
    ) {
      route?.params?.scrollViewRef?.current?.animate({
        from: {
          translateY: 0,
        },
        to: {
          translateY: 100,
        },
      })
      positionBottomBarRef.current = 'goUp'
      reValueScroll.current = contentOffsetY
      valueScrollStop.current.position = 'goUp'
    } else if (
      contentOffsetY < reValueScroll.current - 20 &&
      positionBottomBarRef.current === 'goUp'
    ) {
      route?.params?.scrollViewRef?.current?.animate({
        from: {
          translateY: 100,
        },
        to: {
          translateY: 0,
        },
      })
      positionBottomBarRef.current = 'goDown'
      reValueScroll.current = contentOffsetY
      valueScrollStop.current.position = 'goDown'
    }
  }, [])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.primaryBgColors }}>
      <HeaderEnjoy t={t} onPress={() => navigation.navigate('SearchProduct')} />
      <Box bgColor={Colors.yellowBottomBar} h={96 * scaleH} mx="4" mb="2.5">
        <HStack justifyContent="center" h="100%" alignItems="center" space={4}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MyRewards')}
            style={{ flex: 1, alignItems: 'center' }}
          >
            <VStack w="full" marginLeft={8}>
              <HStack space="1" alignItems="center">
                <JoyStop />
                <Text size={18} font="montserrat-bold" color={Colors.text}>
                  {t('enjoy.joystop')}
                </Text>
              </HStack>

              <Text font="montserrat-bold" color={Colors.text}>
                {t('enjoy.voucherAvailable', {
                  redeemed:
                    dataTotalCouponAndVoucher?.content?.total_coupon ?? 0,
                })}
              </Text>
            </VStack>
          </TouchableOpacity>
          <Divider
            size={0.5}
            orientation="vertical"
            height="100%"
            bgColor={Colors.white}
          />
          <TouchableOpacity
            onPress={() => navigation.navigate('MyCoins')}
            style={{ flex: 1 }}
          >
            <VStack w="full">
              <HStack space="1" alignItems="center">
                <JCoin />
                <Text size={18} font="montserrat-bold" color={Colors.text}>
                  {t('enjoy.jcoin')} {account?.['j_coin'] ?? 0}
                </Text>
              </HStack>
              <Text font="montserrat-bold" color={Colors.text}>
                {t('enjoy.discount')}
              </Text>
              <Text font="montserrat-bold" color={Colors.text}>
                {t('enjoy.coupons')}:{' '}
                {dataTotalCouponAndVoucher?.content?.total_voucher ?? 0}
              </Text>
            </VStack>
          </TouchableOpacity>
        </HStack>
      </Box>
      <ScrollViewGesture
        scrollEnabled={false}
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        scrollEventThrottle={16}
      >
        <Box w={width_screen}>
          <ScrollViewGesture
            scrollEventThrottle={16}
            onScroll={onScroll}
            onScrollEndDrag={(e) => {
              reValueScroll.current = e.nativeEvent.contentOffset.y
              valueScrollStop.current.value = e.nativeEvent.contentOffset.y
            }}
            showsVerticalScrollIndicator={false}
          >
            <JoyStopsTab
              t={t}
              navigation={navigation}
              setSelectBottomTab={route?.params?.setSelectBottomTab as any}
            />
          </ScrollViewGesture>
        </Box>
      </ScrollViewGesture>
    </SafeAreaViewCustom>
  )
}

export default EnjoyScreen
