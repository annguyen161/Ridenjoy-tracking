import React, { useEffect, useState, useRef } from 'react'
import {
  Image,
  ImageBackground,
  Pressable,
  TouchableOpacity,
  View,
} from 'react-native'
import { Box, Center, HStack, Skeleton, VStack } from 'native-base'
import { Pagination } from 'react-native-snap-carousel'
import { StackNavigationProp } from '@react-navigation/stack'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'
import { Colors } from '../../../theme/Variables'
import { LineTextContent } from './LineTextContent'
import { ScrollView, Text } from '../../../components'
import {
  StopListType,
  useCategoriesQuery,
  useLazyAllStopListQuery,
  useLazyShopListQuery,
} from '../../../services/modules/enjoy'
import { RootStackParamList } from '../../../../@types/navigation'
import { JoyStopList } from './JoyStopList'
import { ShopList } from './ShopList'

type JoyStopsTabProps = {
  t: Function
  navigation: StackNavigationProp<RootStackParamList, 'Enjoy', undefined>
  setSelectBottomTab: (value: number) => void
}

type renderPaginationProps = {
  activeIndex: number
  carouselDataLength: number
}

type JoyStopScrollViewProps = {
  onPress: (value: StopListType) => void
  isFetching: boolean
  joyStops: StopListType[]
}

export const renderPagination = ({
  activeIndex,
  carouselDataLength,
}: renderPaginationProps) => {
  return (
    <Pagination
      containerStyle={{
        width: 30,
        position: 'absolute',
        bottom: -15,
        right: 30,
      }}
      dotsLength={carouselDataLength}
      activeDotIndex={activeIndex}
      dotStyle={{ borderRadius: 5 }}
      inactiveDotColor={Colors.grey800}
      dotColor={Colors.activeDot}
      inactiveDotOpacity={1}
      inactiveDotScale={1}
    />
  )
}

export const renderItem = (
  item: string,
  activeIndex: number,
  carouselDataLength: number
) => {
  return (
    <ImageBackground
      source={{
        uri: item,
      }}
      style={{ width: width_screen - 16 * 2, height: 210 * scaleH }}
      borderRadius={24 * scaleW}
      resizeMode="contain"
    >
      {renderPagination({
        activeIndex: activeIndex,
        carouselDataLength: carouselDataLength,
      })}
    </ImageBackground>
  )
}

export const JoyStopScrollView = ({
  onPress,
  isFetching,
  joyStops,
}: JoyStopScrollViewProps) => {
  const [activeIndex, setActiveIndex] = useState<number>(0)

  return (
    <>
      <ScrollView
        horizontal
        px="0"
        contentContainerStyle={{ paddingHorizontal: 16 }}
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        scrollEventThrottle={16}
        onScroll={(e) => {
          setActiveIndex(
            Number((e?.nativeEvent?.contentOffset?.x / width_screen).toFixed(0))
          )
        }}
      >
        <HStack space="8">
          {isFetching ? (
            <Skeleton w={width_screen - 32} h={270 * scaleH} />
          ) : (
            joyStops?.map((item, index) => (
              <Pressable key={index} onPress={() => onPress(item)}>
                <VStack space="1">
                  <Image
                    source={{ uri: item?.images?.[0] }}
                    style={{
                      width: width_screen - 32,
                      height: 270 * scaleH,
                    }}
                  />
                  <VStack>
                    <Text
                      font="montserrat-bold"
                      color={Colors.text}
                      maxWidth={width_screen - 32}
                      numberOfLines={2}
                    >
                      {item?.header_text}
                    </Text>
                    <Text
                      font="montserrat-medium"
                      color={Colors.text}
                      maxWidth={width_screen - 32}
                      numberOfLines={2}
                    >
                      {item?.body_text}
                    </Text>
                  </VStack>
                </VStack>
              </Pressable>
            ))
          )}
        </HStack>
      </ScrollView>
      {!isFetching && Boolean(joyStops?.length) && (
        <HStack justifyContent="center" alignItems="center" space="2.5" mt="3">
          {joyStops?.map((_, index) => (
            <Box
              key={index}
              w={(activeIndex === index ? 30 : 15) * scaleW}
              h={8 * scaleH}
              bgColor={Colors[activeIndex === index ? 'green1000' : 'grey800']}
              borderRadius={10 * scaleH}
            />
          ))}
        </HStack>
      )}
    </>
  )
}

export const JoyStopsTab = ({
  t,
  navigation,
  setSelectBottomTab,
}: JoyStopsTabProps) => {
  const { data: dataCategories, isFetching } = useCategoriesQuery()
  const [triggerShopList, dataShopList] = useLazyShopListQuery()
  const [triggerStopList, dataAllStopList] = useLazyAllStopListQuery()
  const [viewAllJoyStop, setViewAllJoyStop] = useState<boolean>(false)
  const [viewAllShop, setViewAllShop] = useState<boolean>(false)
  const categoryIdRef = useRef<string>('')

  const [categories, setCategories] = useState<any[]>([])

  useEffect(() => {
    if (dataCategories?.content) {
      setCategories(dataCategories.content)
    }
  }, [dataCategories])

  const handleGetAllData = () => {
    categoryIdRef.current = ''
    triggerStopList({ page: 1 })
    triggerShopList({ limit: 30, offset: 1 })
  }

  useEffect(() => {
    handleGetAllData()
  }, [])

  const handleCategoryPress = (item: any) => {
    categoryIdRef.current = item?.id
    triggerStopList({ page: 1, categoryId: item?.id })
    triggerShopList({
      limit: 30,
      offset: 1,
      categoryId: item?.id,
    })
    setViewAllJoyStop(false)
    setViewAllShop(false)
  }

  return (
    <VStack space="3" pb="6">
      <VStack pt="2">
        <ScrollView px={0} horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((item, index) => (
            <TouchableOpacity
              key={index}
              disabled={
                dataShopList?.isFetching ||
                dataAllStopList?.isFetching ||
                categoryIdRef.current === item?.id
              }
              style={{
                alignItems: 'center',
                width: 105 * scaleH,
              }}
              onPress={() => handleCategoryPress(item)}
            >
              <Center>
                <Center
                  bgColor={
                    categoryIdRef.current === item?.id
                      ? Colors.grayBgBottom
                      : Colors.white
                  }
                  w={60}
                  h={60}
                  borderRadius="full"
                  borderWidth={1}
                  borderColor={Colors.grayBgBottom}
                >
                  <Image
                    source={{ uri: item?.image }}
                    style={{ width: 32 * scaleH, height: 32 * scaleH }}
                  />
                </Center>
                <Text
                  size={18}
                  font={categoryIdRef.current === item?.id ? 'bold' : ''}
                  color={Colors.text}
                  lineHeight={18 * 1.7}
                >
                  {t(item?.name)}
                </Text>
              </Center>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </VStack>
      <VStack space="3" px="4" pt="2">
        <VStack>
          {!viewAllShop &&
            !viewAllJoyStop &&
            Boolean(dataAllStopList?.data?.content?.data?.length) && (
              <LineTextContent
                t={t}
                textLeft="enjoy.joyStops"
                textRight="enjoy.viewAll"
                uppercase
                onPressRight={() => setViewAllJoyStop(true)}
              />
            )}
        </VStack>
      </VStack>
      {viewAllShop || viewAllJoyStop ? (
        (viewAllJoyStop && (
          <JoyStopList
            t={t}
            onPress={(item) => {
              setSelectBottomTab(2)
              navigation.navigate('OneMapRide', {
                beforeScreen: () => navigation.navigate('Enjoy'),
                itemFeaturedShop: {
                  ...item,
                  location: item?.location,
                },
              })
            }}
            data={dataAllStopList?.data?.content?.data ?? []}
            onPressBack={() => {
              categoryIdRef.current && handleGetAllData()
              setViewAllJoyStop(false)
            }}
          />
        )) ||
        (viewAllShop && (
          <ShopList
            t={t}
            onPress={(shopInfo) => {
              navigation.navigate('DetailShop', { shopId: shopInfo?.id })
            }}
            data={dataShopList?.data?.content?.data ?? []}
            onPressBack={() => {
              categoryIdRef.current && handleGetAllData()
              setViewAllShop(false)
            }}
          />
        ))
      ) : (
        <>
          <JoyStopScrollView
            isFetching={dataAllStopList?.isFetching}
            joyStops={dataAllStopList?.data?.content?.data as StopListType[]}
            onPress={(item) => {
              setSelectBottomTab(2)
              navigation.navigate('OneMapRide', {
                beforeScreen: () => navigation.navigate('Enjoy'),
                itemFeaturedShop: {
                  ...item,
                  location: item?.location,
                },
              })
            }}
          />
          <VStack px="4">
            {Boolean(dataShopList?.data?.content?.data?.length) && (
              <LineTextContent
                t={t}
                textLeft="enjoy.marketplace"
                textRight="enjoy.viewAll"
                uppercase
                onPressRight={() => setViewAllShop(true)}
              />
            )}
          </VStack>
          <ScrollView
            horizontal
            px="0"
            contentContainerStyle={{ paddingHorizontal: 16 }}
            showsHorizontalScrollIndicator={false}
            pb={5}
          >
            <HStack space="4">
              {dataShopList?.isFetching ? (
                <HStack space="2.5">
                  <Skeleton w={300 * scaleW} h={150 * scaleH} />
                  <Skeleton w={300 * scaleW} h={150 * scaleH} />
                </HStack>
              ) : (
                dataShopList?.data?.content?.data?.map((item, index) => (
                  <Pressable
                    key={index}
                    onPress={() =>
                      navigation.navigate('DetailShop', {
                        shopId: String(item?.id),
                      })
                    }
                  >
                    <VStack space="1">
                      <Image
                        source={{ uri: item?.images?.[0] }}
                        style={{
                          width: 300 * scaleW,
                          height: 150 * scaleH,
                        }}
                      />
                      <VStack>
                        <Text
                          font="montserrat-bold"
                          color={Colors.text}
                          maxWidth={300 * scaleW}
                          numberOfLines={2}
                        >
                          {item?.header_text}
                        </Text>
                        <Text
                          font="montserrat-medium"
                          color={Colors.text}
                          maxWidth={275 * scaleW}
                          numberOfLines={2}
                        >
                          {item?.body_text}
                        </Text>
                      </VStack>
                    </VStack>
                  </Pressable>
                ))
              )}
            </HStack>
          </ScrollView>
        </>
      )}
    </VStack>
  )
}
