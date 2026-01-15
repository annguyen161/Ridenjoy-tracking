import { ImageBackground, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { Box, View } from 'native-base'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { Colors } from '../../../theme/Variables'
import { SendHotspotIcon } from '../../../theme/svgs'
import { Text } from '../../../components'
import { HotspotType } from '../../../../@types/type'

export type PostHotspotProps = {
  t: Function
  dataHotspot: HotspotType
  onPress: () => void
}

export const PostHotspot = ({ t, dataHotspot, onPress }: PostHotspotProps) => {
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
    <View>
      <ImageBackground
        source={{
          uri: dataHotspot?.images?.[0],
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
            {dataHotspot?.hotspot_name}
          </Text>
          <Text color={Colors.black} marginLeft={5 * scaleW}>
            {handleShortDescription(dataHotspot?.short_description)}
          </Text>
        </Box>

        <View flex={1} />
        <TouchableOpacity style={styles.joinNow} onPress={onPress}>
          <Text
            size={14}
            style={{
              fontWeight: 'bold',
              color: Colors.text,
            }}
            uppercase
          >
            {t('home.discover')}
          </Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  imgBg: {
    height: 288 * scaleH,
  },
  joinNow: {
    alignSelf: 'flex-end',
    alignItems: 'center',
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
