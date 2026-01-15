import React from 'react'
import { CloseIcon, HStack, Input } from 'native-base'
import { TouchableOpacity } from 'react-native'
import { Colors } from '../../../theme/Variables'
import { RouteOneMapIcon } from '../../../theme/svgs'
import { scaleW } from '../../../ultis/Dimensions'

export type InputSearchOneMapProps = {
  t: Function
  setShowSearch: (value: boolean) => void
  searchValue: string
  setSearchValue: (value: string) => void
  setShowSelectRoute: (value: boolean) => void
}

export const InputSearchOneMap = ({
  t,
  setShowSearch,
  searchValue,
  setSearchValue,
  setShowSelectRoute,
}: InputSearchOneMapProps) => {
  return (
    <HStack borderRadius={12} w={275 * scaleW} alignItems="center">
      <Input
        borderColor="transparent"
        placeholder={t('onemap.searchOneMap')}
        w={260 * scaleW}
        focusOutlineColor="transparent"
        backgroundColor="transparent"
        onPressIn={() => setShowSearch(true)}
        value={searchValue}
        onChangeText={setSearchValue}
      />
      {searchValue ? (
        <TouchableOpacity onPress={() => setSearchValue('')}>
          <CloseIcon style={{ marginLeft: 25, color: Colors.grey200 }} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={() => setShowSelectRoute(true)}>
          <RouteOneMapIcon />
        </TouchableOpacity>
      )}
    </HStack>
  )
}
