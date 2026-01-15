import React from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'
import { Box, View } from 'native-base'
import FastImage from 'react-native-fast-image'
import { Text } from '../../../components'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { Colors } from '../../../theme/Variables'
import { PlusIcon } from '../../../theme/svgs'
import { StackNavigationProp } from '@react-navigation/stack/lib/typescript/src/types'
import { RootStackParamList } from '../../../../@types/navigation'
import { ListEvents } from '../../../services/modules/discover'
import { DetailEventType } from '../../../../@types/type'
import { AccountState } from '../../../store/account'

type PostEventProps = {
  event: ListEvents
  navigation: StackNavigationProp<RootStackParamList, 'Home', undefined>
  account: AccountState
  setModalLoginRequired: (value: boolean) => void
  t: Function
}

export const PostEvent = ({
  event,
  navigation,
  account,
  setModalLoginRequired,
  t,
}: PostEventProps) => {
  const { user, ...detailEvent } = event

  const handlePress = () => {
    if (!account?.token) {
      setModalLoginRequired(true)
      return
    }

    navigation.navigate('DetailEvent', {
      eventId: event?.id,
      isRegister: event?.is_register as 0 | 1,
    })
  }

  const handleShortDescription = (description: string | undefined) => {
    if (!description) return ''

    const maxLength = 32
    if (description.length > maxLength) {
      return (
        description.slice(0, maxLength) + '\n' + description.slice(maxLength)
      )
    }

    return description
  }

  return (
    <View position={'relative'}>
      <FastImage
        source={{
          uri: detailEvent?.image,
          cache: FastImage.cacheControl.immutable,
        }}
        style={styles.imgBg}
      >
        <Box
          ml={15 * scaleW}
          mt={15 * scaleH}
          backgroundColor={Colors.white}
          maxWidth={'66%'}
          shadow={6}
          borderBottomRadius={5 * scaleH}
          borderRightRadius={5 * scaleH}
        >
          <Text
            size={18}
            font="montserrat-bold"
            color={Colors.black}
            marginLeft={5 * scaleW}
          >
            {detailEvent?.events_name}
          </Text>
          <Text color={Colors.black} marginLeft={5 * scaleW}>
            {handleShortDescription(detailEvent?.short_description)}
          </Text>
        </Box>

        <View flex={1} />
        <TouchableOpacity style={styles.joinNow} onPress={handlePress}>
          <Text
            size={14}
            style={{
              fontWeight: 'bold',
              color: Colors.text,
            }}
            uppercase
          >
            {t(Boolean(event?.is_register) ? 'button.resume' : 'home.join_now')}
          </Text>
        </TouchableOpacity>
      </FastImage>
    </View>
  )
}

const styles = StyleSheet.create({
  imgBg: {
    height: 288 * scaleH,
  },
  joinNow: {
    alignSelf: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: Colors.white,
    borderRadius: 20,
    marginRight: 15 * scaleW,
    marginBottom: 15 * scaleH,
    flexDirection: 'row',
    width: 100 * scaleH,
  },
  modalView: {
    flex: 1,
    marginTop: 22,
    backgroundColor: Colors.white,
  },
})
