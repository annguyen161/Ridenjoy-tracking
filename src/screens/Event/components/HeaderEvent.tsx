import React from 'react'
import { HStack } from 'native-base'
import { GoBack } from '../../../theme/svgs'
import { Text } from '../../../components'
import { TouchableOpacity } from 'react-native'
import { Colors } from '../../../theme/Variables'

export type HeaderEventProps = {
  t: Function
  onPressBack: () => void
}

export const HeaderEvent = ({ t, onPressBack }: HeaderEventProps) => {
  return (
    <TouchableOpacity onPress={onPressBack}>
      <HStack p="4" alignItems="center" space="2.5">
        <GoBack />
        {/* <Text size={22} font={'montserrat-bold'} color={Colors.text}>
          {t('home.events')}
        </Text> */}
      </HStack>
    </TouchableOpacity>
  )
}
