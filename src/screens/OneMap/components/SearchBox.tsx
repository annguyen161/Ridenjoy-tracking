import React, { useCallback, useEffect, useState } from 'react'
import { Box, HStack } from 'native-base'
import { Keyboard, Platform, TouchableOpacity } from 'react-native'
import { ItemSearchLocation } from '../../Ride/components/ItemSearchLocation'
import { SearchOneMapType } from '../../../../@types/type'
import { showToastError } from '../../../ultis/toastUtil'
import { ScrollView, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { ApiRoutes } from '../../../services/config'
import { useSaveSearchLocationMutation } from '../../../services/modules/ride'
import { GoBackFilled, MenuSearchIcon } from '../../../theme/svgs'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { InputSearchOneMap } from './InputSearchOneMap'

export type SearchBoxProps = {
  t: Function
  onChooseLocation: (value: SearchOneMapType) => void
  setShowSearch: (value: boolean) => void
  setShowSelectRoute: (value: boolean) => void
  handleOpenAndCloseBottomBar: (value: boolean) => void
}

export const SearchBox = ({
  t,
  onChooseLocation,
  setShowSearch,
  setShowSelectRoute,
  handleOpenAndCloseBottomBar,
}: SearchBoxProps) => {
  const [searchList, setSearchList] = useState<SearchOneMapType[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [saveSearchLocation] = useSaveSearchLocationMutation()
  const [searchValue, setSearchValue] = useState<string>('')

  useEffect(() => {
    Boolean(searchValue) && setLoading(true)
    const timeOut = setTimeout(() => {
      Boolean(searchValue) && handleSearchOneMap(searchValue)
    }, 300)
    !Boolean(searchValue) && setSearchList([])

    return () => clearTimeout(timeOut)
  }, [searchValue])

  const handleSearchOneMap = useCallback(async (searchVal: string) => {
    try {
      const searchOneMap = await fetch(
        `${ApiRoutes.SEARCH_ONEMAP}?searchVal=${searchVal}&returnGeom=Y&getAddrDetails=Y`
      )
      const resultSearch = await searchOneMap.json()
      Boolean(resultSearch?.found) &&
        saveSearchLocation({ found: resultSearch?.found, keyword: searchVal })
      Boolean(resultSearch?.results?.length) &&
        setSearchList(resultSearch?.results)
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorFetchListLocation'),
      })
    } finally {
      setLoading(false)
    }
  }, [])

  return (
    <Box
      flex={1}
      bgColor="white"
      pt={(Platform.OS === 'ios' ? 50 : 40) * scaleH}
      zIndex={100}
    >
      <HStack alignItems="center" px="4" bgColor="white">
        <TouchableOpacity
          style={{
            borderRadius: 20,
            backgroundColor: 'white',
            shadowColor: Colors.text,
            elevation: 5,
            shadowOffset: { width: -2, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
          }}
          onPress={() => {
            Keyboard.dismiss()
            setShowSearch(false)
            handleOpenAndCloseBottomBar(true)
          }}
        >
          <GoBackFilled />
        </TouchableOpacity>
        <HStack
          space="2.5"
          bgColor="white"
          borderRadius={20}
          alignItems="center"
          py="0.5"
          ml="2.5"
          px="2.5"
          width={330 * scaleW}
          shadow={3}
          h={50 * scaleH}
        >
          <InputSearchOneMap
            t={t}
            setShowSearch={setShowSearch}
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            setShowSelectRoute={setShowSelectRoute}
          />
        </HStack>
      </HStack>
      <ScrollView onScroll={() => Keyboard.dismiss()}>
        {loading && (
          <Text
            size={18}
            font="montserrat-medium"
            center
            color={Colors.textGray}
            style={{ paddingVertical: 10 }}
          >{`${t('addLocation.searching')}...`}</Text>
        )}
        {Boolean(searchValue) &&
          !loading &&
          (Boolean(searchList?.length) ? (
            searchList?.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => onChooseLocation(item)}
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
          ) : (
            <Text
              size={18}
              font="montserrat-medium"
              center
              color={Colors.textGray}
              style={{ paddingVertical: 10 }}
            >
              {t('info.infoNotFoundCoordinateOfLocation')}
            </Text>
          ))}
      </ScrollView>
    </Box>
  )
}
