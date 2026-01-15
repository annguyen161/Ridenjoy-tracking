import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, HStack, VStack, Skeleton } from 'native-base'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import { kmUnit, co2Unit } from '../../ultis/unitUtils'
import { ItemMyRide } from './components/ItemMyRide'
import { useMyRideListQuery } from '../../services/modules/profile'

const MyRideScreen = ({ navigation }: RootStackScreenProps<'MyRide'>) => {
  const { t } = useTranslation()
  const { data: myRideList, isFetching: isFetchMyRideList } =
    useMyRideListQuery()
  const totalMil = useMemo(
    () =>
      myRideList?.content?.reduce(
        (total, cur) => (cur?.distance > 0 ? (total += cur?.distance) : total),
        0
      ),
    [myRideList]
  )
  const validHistoryRoute = useMemo(
    () =>
      myRideList?.content?.reduce(
        (total, cur) => (cur?.distance > 0 ? (total += 1) : total),
        0
      ),
    [myRideList]
  )
  const totalGHGAvoided = useMemo(
    () =>
      (myRideList?.content?.reduce(
        (total, cur) => (cur?.distance > 0 ? (total += cur?.distance) : total),
        0
      ) ?? 0) * 0.17,
    [myRideList]
  )

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        hideButton
        t={t}
        title="profile.myTrips"
        onPressBack={() => navigation.goBack()}
      />
      <ScrollView bgColor={Colors.bgGray}>
        <VStack space="4" mt="4">
          <HStack
            bgColor="white"
            justifyContent="space-between"
            alignItems="center"
            py="5"
            borderRadius={12}
          >
            <VStack flex={1} alignItems="center">
              <Box>
                <Text size={18} font="montserrat-bold" color={Colors.text}>
                  {totalMil?.toFixed(2) ?? 0}
                  {kmUnit}
                </Text>
                <Text
                  size={14}
                  font="montserrat-medium"
                  color={Colors.textGray}
                >
                  {t('myRide.totalMileage')}
                </Text>
              </Box>
            </VStack>

            <Box h="100%" w="1" bgColor={Colors.green1000} borderRadius={6} />

            <VStack flex={1} alignItems="center">
              <Box>
                <Text size={18} font="montserrat-bold" color={Colors.text}>
                  {totalGHGAvoided?.toFixed(2) ?? 0}
                  {co2Unit}
                </Text>
                <Text
                  size={14}
                  font="montserrat-medium"
                  color={Colors.textGray}
                >
                  {t('myRide.GHGImpact')}
                </Text>
              </Box>
            </VStack>
          </HStack>
          <VStack space="5" pb="5">
            {isFetchMyRideList
              ? Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} borderRadius={12} h={125} />
                ))
              : myRideList?.content?.map(
                  (item, index) =>
                    item?.distance > 0 && (
                      <ItemMyRide
                        key={index}
                        t={t}
                        data={item}
                        onPress={() =>
                          navigation.navigate('TripHistory', {
                            historyRoute: item,
                          })
                        }
                      />
                    )
                )}
          </VStack>
        </VStack>
      </ScrollView>
    </SafeAreaViewCustom>
  )
}

export default MyRideScreen
