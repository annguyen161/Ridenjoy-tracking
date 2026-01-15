import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { ImageBackground } from 'react-native'
import { VStack } from 'native-base'
import { Button, ScrollView, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import {
  handleCheckOfOldDevice,
  scaleH,
  scaleW,
  width_screen,
} from '../../../ultis/Dimensions'
import {
  StopListType,
  useCollectCouponMutation,
} from '../../../services/modules/enjoy'
import { ModalShowService } from '../../Ride/components/ModalShowServiceAhead'
import { Coupon } from '../../Ride/components/Coupon'
import { StackNavigationProp } from '@react-navigation/stack'
import { RootStackParamList } from '../../../../@types/navigation'

type ListJoyStopAroundProps = {
  t: Function
  collectPoint?: boolean
  joyStopList: StopListType[]
  showModalServiceAhead: Boolean
  showModalServiceArrived: Boolean
  navigation: StackNavigationProp<
    RootStackParamList,
    'OneMapRide' | 'CollectPoint',
    undefined
  >
  run: boolean
  onShowStopList: () => void
}
export const ListJoyStopAround = memo(
  ({
    joyStopList,
    t,
    collectPoint,
    showModalServiceAhead,
    showModalServiceArrived,
    navigation,
    run,
    onShowStopList,
  }: ListJoyStopAroundProps) => {
    const [showStopList, setShowStopList] = useState<boolean>(false)
    const stopDetailRef = useRef<StopListType | null>(null)
    const [collectCoupon, collectCouponResult] = useCollectCouponMutation()
    const [isModalVisible, setIsModalVisible] = useState<boolean>(true)
    const [isModalTemporarilyHidden, setIsModalTemporarilyHidden] =
      useState<boolean>(false)

    useEffect(() => {
      if (run) {
        stopDetailRef.current = null
        setShowStopList(false)
      }
    }, [run])

    const handleResponseCollectPointSuccess = () => {
      navigation.navigate('MyRewards', {
        coupons: stopDetailRef.current?.coupons,
        nameStop: stopDetailRef.current?.parking_name,
      })
      stopDetailRef.current = null
    }

    const onPressModal = useCallback(() => {
      setShowStopList(true)
      onShowStopList()
    }, [])

    const onCloseCoupon = useCallback(() => {
      stopDetailRef.current = null
      setShowStopList(true)
    }, [])

    const handleCollectCoupon = useCallback(async () => {
      const resultCollectPoint = await collectCoupon(
        stopDetailRef.current?.coupons?.[0]?.id
      ).unwrap()
      resultCollectPoint?.content && handleResponseCollectPointSuccess()
    }, [])

    const onCloseModal = useCallback(() => {
      // setIsModalVisible(false)
      setIsModalTemporarilyHidden(true)
      // setTimeout(() => {
      //   setIsModalVisible(true)
      //   setIsModalTemporarilyHidden(false)
      // }, 5000)
    }, [])

    return (
      <>
        {showModalServiceAhead &&
          !showStopList &&
          !isModalTemporarilyHidden && (
            <ModalShowService
              t={t}
              title="ride.joyStopAlert"
              description="ride.clickOnPinToDiscover"
              distanceAhead={50}
              onPressModal={onPressModal}
              onClose={onCloseModal}
            />
          )}
        {showModalServiceArrived &&
          !showStopList &&
          !isModalTemporarilyHidden && (
            <ModalShowService
              t={t}
              title="ride.joyArrived"
              description="ride.clickOnPinToDiscover"
              distanceAhead={10}
              onPressModal={onPressModal}
              onClose={onCloseModal}
            />
          )}
        {showStopList && (
          <ScrollView
            horizontal
            contentContainerStyle={{
              gap: 12 * scaleW,
              paddingRight: 32 * scaleW,
            }}
            position="absolute"
            width={width_screen}
            bottom={
              (collectPoint ? 235 : handleCheckOfOldDevice() ? 220 : 205) *
              scaleH
            }
            zIndex={2000}
            showsHorizontalScrollIndicator={false}
            pb="1"
          >
            {joyStopList?.map((item, index) => (
              <VStack
                key={index}
                borderWidth={5}
                borderColor={Colors.white}
                borderRadius={30 * scaleH}
                shadow={3}
                backgroundColor={Colors.white}
                w={350 * scaleW}
                h={200 * scaleH}
              >
                <ImageBackground
                  source={{ uri: item?.images?.[0] }}
                  style={{
                    flex: 1,
                    justifyContent: 'space-between',
                  }}
                  borderRadius={26 * scaleH}
                >
                  <VStack mt="1">
                    <Text
                      font="montserrat-bold"
                      color={Colors.white}
                      size={24}
                      uppercase
                      center
                    >
                      {t('onemap.welcomeToJoyStop')}
                    </Text>
                    <Text
                      font="montserrat-medium"
                      color={Colors.white}
                      size={20}
                      center
                    >
                      {t('onemap.clickOnCollectToEnjoyCoupons')}
                    </Text>
                  </VStack>
                  <VStack
                    alignItems="flex-end"
                    marginRight={15 * scaleW}
                    marginBottom={15 * scaleH}
                  >
                    <Button
                      disabled={
                        Boolean(item?.coupons?.[0]?.collected) ||
                        !Boolean(item?.coupons?.length)
                      }
                      title={t(
                        `button.${
                          item?.coupons?.[0]?.collected
                            ? 'collected'
                            : 'collect'
                        }`
                      )}
                      colorTitle={Colors.white}
                      width={110 * scaleW}
                      titleSize={18}
                      height={36 * scaleH}
                      customContainer={{
                        backgroundColor:
                          Colors[
                            item?.coupons?.[0]?.collected ||
                            !item?.coupons?.length
                              ? 'textGrey'
                              : 'green1000'
                          ],
                        borderRadius: 15 * scaleH,
                      }}
                      onPress={() => {
                        stopDetailRef.current = item
                        setShowStopList(false)
                      }}
                    />
                  </VStack>
                </ImageBackground>
              </VStack>
            ))}
          </ScrollView>
        )}
        {!showStopList &&
          stopDetailRef.current?.coupons &&
          stopDetailRef.current?.coupons?.length > 0 && (
            <Coupon
              open
              onClose={onCloseCoupon}
              imgStop={stopDetailRef.current?.images?.[0]}
              imgCoupon={stopDetailRef.current?.coupons?.[0]?.image}
              handleCollect={handleCollectCoupon}
              loadingCollect={collectCouponResult?.isLoading}
              errorCollect={
                collectCouponResult?.isError ? t('error.errorCollect') : ''
              }
              collected={
                stopDetailRef.current?.coupons?.[0]?.collected as 0 | 1
              }
            />
          )}
      </>
    )
  }
)
