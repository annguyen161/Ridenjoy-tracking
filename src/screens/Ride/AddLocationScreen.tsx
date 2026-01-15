import React, { useState, useCallback, useEffect } from 'react'
import { Keyboard, TouchableOpacity } from 'react-native'
import { HStack, Input, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import { StackNavigationProp } from '@react-navigation/stack'
import {
  RootStackParamList,
  RootStackScreenProps,
} from '../../../@types/navigation'
import { Button, SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { scaleH, scaleW } from '../../ultis/Dimensions'
import { showToastError, showToastInfo } from '../../ultis/toastUtil'
import { ItemSearchLocation } from './components/ItemSearchLocation'
import { ClearCircleIcon } from '../../theme/svgs'
import { SearchLocationType, SearchOneMapType } from '../../../@types/type'
import { ApiRoutes } from '../../services/config'
import { useSaveSearchLocationMutation } from '../../services/modules/ride'

export type HeaderAddLocationProps = {
  t: Function
  navigation: StackNavigationProp<RootStackParamList, 'AddLocation', undefined>
  searchValue: string
  setSearchValue: (value: string) => void
  handleSearch: (value: string) => void
  setResultSearchList: (value: []) => void
  handleSelectLocationJoy: () => void
  setLoading: (value: boolean) => void
}

const HeaderAddLocation = ({
  t,
  navigation,
  searchValue,
  setSearchValue,
  handleSearch,
  setResultSearchList,
  handleSelectLocationJoy,
  setLoading,
}: HeaderAddLocationProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      searchValue && handleSearch(searchValue)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchValue])

  return (
    <VStack space="5" pt="5" px="2.5" pb="2.5">
      <HStack justifyContent="space-between" alignItems="center">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ width: 80 * scaleW }}
        >
          <Text size={14} font="montserrat-bold" color={Colors.text}>
            {t('button.cancel').toUpperCase()}
          </Text>
        </TouchableOpacity>
        <Text size={18} font="montserrat-bold" color={Colors.text}>
          {t('addLocation.location').toUpperCase()}
        </Text>
        <Button
          colorTitle={Colors.text}
          title={t('button.ok')}
          customContainer={{
            backgroundColor: Colors.yellow1000,
            borderRadius: 20 * scaleW,
          }}
          width={80 * scaleW}
          height={40 * scaleH}
          titleSize={16}
          onPress={handleSelectLocationJoy}
        />
      </HStack>
      <Input
        bgColor="white"
        textAlign="center"
        borderWidth={0}
        placeholder={t('addLocation.placeholderSearchLocation')}
        fontFamily="Montserrat-Medium"
        fontSize={18}
        value={searchValue}
        onChangeText={(textSeach) => {
          setSearchValue(textSeach)
          setLoading(true)
        }}
        rightElement={
          searchValue ? (
            <TouchableOpacity
              onPress={() => {
                Keyboard.dismiss()
                setSearchValue('')
                setResultSearchList([])
              }}
              style={{ marginRight: 5 }}
            >
              <ClearCircleIcon />
            </TouchableOpacity>
          ) : undefined
        }
      />
    </VStack>
  )
}

const AddLocationScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'AddLocation'>) => {
  const { t } = useTranslation()
  const [searchValue, setSearchValue] = useState<string>()
  // const [resultSearchList, setResultSearchList] = useState<
  //   SearchLocationType[]
  // >([])
  const [resultSearchList, setResultSearchList] = useState<SearchOneMapType[]>(
    []
  )
  const [selectLocation, setSelectLocation] = useState<number | undefined>()
  const [loading, setLoading] = useState<boolean>(false)
  const [saveSearchLocation] = useSaveSearchLocationMutation()

  const handleRetrieveLocationSelected = async (mapbox_id: string) => {
    const url =
      `${ApiRoutes.RETRIEVE_LOCATION_MAPBOX}/${mapbox_id}?` +
      new URLSearchParams({
        session_token: '',
        access_token: process.env.PUBLIC_TOKEN_MAPBOX as string,
      })
    const response = await fetch(url)
    await response
      .json()
      .then((result) => {
        if (result?.features?.length > 0) {
          route?.params?.setSelectLocationJoy(
            result?.features?.[0]?.geometry?.coordinates as [number, number]
          )
          route?.params?.setNameLocation(
            `${result?.features?.[0]?.properties?.name}, ${result?.features?.[0]?.properties?.full_address}`
          )
          navigation.goBack()
        } else {
          showToastInfo({
            title: t('toast.info'),
            message: t('info.infoNotFoundCoordinateOfLocation'),
          })
        }
      })
      .catch(() => {
        showToastError({
          title: t('toast.failed'),
          message: t('error.errorFetchLocationDetail'),
        })
      })
  }

  // const handleSearchLocation = useCallback(
  //   async (textSearch: string) => {
  //     setSelectLocation(undefined)
  //     if (textSearch) {
  //       const url =
  //         `${ApiRoutes.SEARCH_MAPBOX}?q=${textSearch}&` +
  //         new URLSearchParams({
  //           access_token: process.env.PUBLIC_TOKEN_MAPBOX as string,
  //           session_token: '',
  //           language: 'en', //response return english
  //           country: 'sg', //Singapore
  //           proximity: `${route?.params?.location?.longitude},${route?.params?.location?.latitude}`,
  //           limit: '10',
  //         })
  //       const response = await fetch(url)
  //       await response
  //         .json()
  //         .then(
  //           (result) =>
  //             result?.suggestions.length > 0 &&
  //             setResultSearchList(result?.suggestions)
  //         )
  //         .catch(() =>
  //           showToastError({
  //             title: t('toast.failed'),
  //             message: t('error.errorFetchListLocation'),
  //           })
  //         )
  //       setLoading(false)
  //     } else {
  //       setResultSearchList([])
  //     }
  //   },
  //   [searchValue]
  // )

  const handleSearchLocation = useCallback(async (searchVal: string) => {
    try {
      const searchOneMap = await fetch(
        `${ApiRoutes.SEARCH_ONEMAP}?searchVal=${searchVal}&returnGeom=Y&getAddrDetails=Y`
      )
      const resultSearch = await searchOneMap.json()
      Boolean(resultSearch?.found) &&
        saveSearchLocation({ keyword: searchVal, found: resultSearch?.found })
      Boolean(resultSearch?.results?.length) &&
        setResultSearchList(resultSearch?.results)
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorFetchListLocation'),
      })
    } finally {
      setLoading(false)
    }
  }, [])

  const handleSelectLocationJoy = () => {
    Keyboard.dismiss()
    //for mapbox
    // selectLocation &&
    //   handleRetrieveLocationSelected(
    //     resultSearchList[selectLocation as number]?.mapbox_id
    //   )

    //for onemap
    route?.params?.setNameLocation(
      resultSearchList[selectLocation as number]?.ADDRESS
    )
    route?.params?.setSelectLocationJoy([
      Number(resultSearchList[selectLocation as number]?.LONGITUDE),
      Number(resultSearchList[selectLocation as number]?.LATITUDE),
    ])
    navigation.goBack()
  }

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.grey600 }}>
      <HeaderAddLocation
        t={t}
        navigation={navigation}
        searchValue={searchValue as string}
        setSearchValue={setSearchValue}
        handleSearch={handleSearchLocation}
        setResultSearchList={setResultSearchList}
        handleSelectLocationJoy={handleSelectLocationJoy}
        setLoading={setLoading}
      />
      <ScrollView
        style={{ backgroundColor: Colors.white }}
        onScroll={() => Keyboard.dismiss()}
      >
        {loading ? (
          <Text
            size={18}
            font="montserrat-medium"
            center
            color={Colors.textGray}
            style={{ paddingVertical: 10 }}
          >{`${t('addLocation.searching')}...`}</Text>
        ) : (
          resultSearchList?.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectLocation(index)}
              style={{
                backgroundColor:
                  selectLocation === index ? Colors.bgGray : 'transparent',
              }}
            >
              <ItemSearchLocation
                name={item?.SEARCHVAL}
                full_address={item?.ADDRESS as string}
                feature_type={'search'}
                distance={1000000}
                place_formatted={''}
                search
              />
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaViewCustom>
  )
}

export default AddLocationScreen
