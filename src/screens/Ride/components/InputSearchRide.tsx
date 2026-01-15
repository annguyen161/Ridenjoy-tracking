import React from 'react'
import { Input } from 'native-base'
import { Keyboard, TouchableOpacity } from 'react-native'
import { scaleW, width_screen } from '../../../ultis/Dimensions'
import { Colors } from '../../../theme/Variables'
import { ClearCircleIcon, SearchIcon } from '../../../theme/svgs'

export type InputSearchRideProps = {
  showSearch: boolean
  searchValue: string
  setSearchValue: (value: string) => void
  setShowSearch: (value: boolean) => void
  setResultSearchList: (value: []) => void
  t: Function
}

export const InputSearchRide = ({
  showSearch,
  searchValue,
  setSearchValue,
  setShowSearch,
  setResultSearchList,
  t,
}: InputSearchRideProps) => {
  return (
    <Input
      bgColor="white"
      w={showSearch ? width_screen - 60 : width_screen - 80}
      h={45}
      borderRadius={20 * scaleW}
      borderWidth={showSearch ? 2 : 0}
      borderColor={Colors.grey1000}
      focusOutlineColor={Colors.grey1000}
      placeholder={t('addLocation.placeholderSearch')}
      fontFamily="Montserrat-Medium"
      fontSize={14}
      value={searchValue}
      onChangeText={setSearchValue}
      leftElement={<SearchIcon style={{ marginLeft: 5 }} />}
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
            <ClearCircleIcon fill={Colors.white} stroke={Colors.green1000} />
          </TouchableOpacity>
        ) : undefined
      }
      onPressIn={() => setShowSearch(true)}
    />
  )
}
