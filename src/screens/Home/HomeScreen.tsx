import React, { useEffect, useRef, useState, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Center, View } from 'native-base'
import { RootStackScreenProps } from '../../..//@types/navigation'
import { HomeTabSlide } from './components/HomeTabSlide'
import { useGetInfoQuery } from '../../services/modules/auth'
import { storeDataAuth } from '../../store/account'
import { useDispatch, useSelector } from 'react-redux'
import { Home } from './components/Home'
import { Events } from './components/Events'
import { accountSelector } from '../../store/selector/AccountSelector'
import { Hotspot } from './components/Hotspot'
import { Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { scaleH } from '../../ultis/Dimensions'
import BottomSheet from '@gorhom/bottom-sheet'
import BottomSheetMore from './components/More'

export enum MenuHomeTab {
  Home = 'more.home',
  Challenges = 'home.challenges',
  Hotspots = 'home.hotspots',
  More = 'home.more',
  Insurance = 'home.insurance',
  MechanicOnDemand = 'home.mechanicOnDemand',
  BikeTransport = 'home.bikeTransport',
}

const HomeScreen = ({ navigation, route }: RootStackScreenProps<'Home'>) => {
  const { t } = useTranslation()
  const account = useSelector(accountSelector)
  const { data: userInfo, isSuccess, isFetching } = useGetInfoQuery()

  const dispatch = useDispatch()
  const [selectTab, setSelectTab] = useState<string>(
    route?.params?.selectTab as string
  )
  const reValueScroll = useRef<number>(0)
  const positionBottomBarRef = useRef<'goUp' | 'goDown'>('goDown')
  const bottomSheetRef = useRef<BottomSheet>(null)

  const handleMoreTabPress = () => {
    bottomSheetRef.current?.expand()
  }

  useEffect(() => {
    reValueScroll.current = 0
    positionBottomBarRef.current === 'goUp' &&
      route?.params?.scrollViewRef?.current?.animate({
        from: {
          translateY: 100,
        },
        to: {
          translateY: 0,
        },
      })
    positionBottomBarRef.current = 'goDown'
  }, [selectTab])

  const onScroll = useCallback((e: any) => {
    let contentOffsetY = e.nativeEvent.contentOffset.y
    if (contentOffsetY <= 0) {
      return
    }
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
    }
  }, [])

  const sortedObject = (value: any) =>
    Object.keys(value)
      .sort()
      .reduce((obj: any, key) => {
        obj[key] = value[key]
        return obj
      }, {})

  useEffect(() => {
    if (isSuccess && account.loggedIn) {
      if (
        JSON.stringify(
          sortedObject({
            token: account.token,
            ...userInfo?.content,
            loggedIn: account.loggedIn,
            profile: account.profile,
          })
        ) !== JSON.stringify(sortedObject(account))
      ) {
        dispatch(storeDataAuth({ token: account.token, ...userInfo?.content }))
      }
    }
  }, [isFetching])

  const tabScreen: any = {
    'home.home': (
      <Home
        t={t}
        onScroll={onScroll}
        onScrollEnd={(e) =>
          (reValueScroll.current = e.nativeEvent.contentOffset.y)
        }
        navigation={navigation}
        setSelectBottomTab={route?.params?.setSelectBottomTab as any}
      />
    ),
    'home.challenges': (
      <Events
        t={t}
        onScroll={onScroll}
        navigation={navigation}
        onScrollEnd={(e) =>
          (reValueScroll.current = e.nativeEvent.contentOffset.y)
        }
      />
    ),
    'home.hotspot': (
      <Hotspot
        t={t}
        onScroll={onScroll}
        navigation={navigation}
        onScrollEnd={(e) =>
          (reValueScroll.current = e.nativeEvent.contentOffset.y)
        }
        setSelectBottomTab={route?.params?.setSelectBottomTab as any}
      />
    ),
    'home.more': (
      <Home
        t={t}
        onScroll={onScroll}
        onScrollEnd={(e) =>
          (reValueScroll.current = e.nativeEvent.contentOffset.y)
        }
        navigation={navigation}
        setSelectBottomTab={route?.params?.setSelectBottomTab as any}
      />
    ),
    'home.insurance': (
      <Center pt={250 * scaleH}>
        <Text font="montserrat-medium" color={Colors.textGrey}>
          {t('home.comingSoon')}
        </Text>
      </Center>
    ),
    'home.mechanicOnDemand': (
      <Center pt={250 * scaleH}>
        <Text font="montserrat-medium" color={Colors.textGrey}>
          {t('home.comingSoon')}
        </Text>
      </Center>
    ),
    'home.bikeTransport': (
      <Center pt={250 * scaleH}>
        <Text font="montserrat-medium" color={Colors.textGrey}>
          {t('home.comingSoon')}
        </Text>
      </Center>
    ),
  }

  return (
    <Box flex={1} bgColor={Colors.primaryBgColors}>
      <View style={{ backgroundColor: 'white' }}>
        <HomeTabSlide
          t={t}
          setSelectTab={(tab) => {
            setSelectTab(tab)
            if (
              tab === MenuHomeTab.Insurance ||
              tab === MenuHomeTab.MechanicOnDemand ||
              tab === MenuHomeTab.BikeTransport
            ) {
              bottomSheetRef.current?.close()
            } else if (tab === MenuHomeTab.More) {
              handleMoreTabPress()
            }
          }}
          selectTab={selectTab}
        />
      </View>
      {tabScreen[selectTab]}
      <BottomSheetMore
        bottomSheetRef={bottomSheetRef}
        selectTab={selectTab}
        setSelectTab={setSelectTab}
      />
    </Box>
  )
}

export default HomeScreen
