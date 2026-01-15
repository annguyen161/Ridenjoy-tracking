import React from 'react'
import { Box, HStack, Center } from 'native-base'
import { TouchableOpacity } from 'react-native'
import { StackNavigationProp } from '@react-navigation/stack'
import { RidenjoyLogo, NotificationIcon } from '../../../theme/svgs'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { UserDetail } from '../../../../@types/type'
import { RootStackParamList } from '../../../../@types/navigation'

type HeaderHomeProps = {
  account: UserDetail
  navigation: StackNavigationProp<RootStackParamList, 'Home', undefined>
}

export const HeaderHome = ({ account, navigation }: HeaderHomeProps) => {
  return (
    <HStack alignItems="center" justifyContent="space-between" px="5">
      <Box w="5" h="5" />
      <RidenjoyLogo />
      <TouchableOpacity onPress={() => navigation.navigate('NotificationList')}>
        <NotificationIcon />
        {Boolean(account?.notifications_not_read_count) && (
          <Center
            position="absolute"
            w="15"
            h="15"
            borderRadius="full"
            bgColor="red.500"
            right="0"
          >
            <Text size={12} color={Colors.white}>
              {account?.notifications_not_read_count}
            </Text>
          </Center>
        )}
      </TouchableOpacity>
    </HStack>
  )
}
