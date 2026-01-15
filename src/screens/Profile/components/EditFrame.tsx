import { useRef, useState } from 'react'
import { Keyboard, Platform, StyleSheet, TouchableOpacity } from 'react-native'
import { Flex, HStack, Image, Input, VStack } from 'native-base'
import ViewShot from 'react-native-view-shot'
import { SafeAreaViewCustom, Text } from '../../../components'
import { HeaderProfileSetting } from './HeaderProfileSetting'
import { Colors } from '../../../theme/Variables'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../../ultis/Dimensions'
import { FileImageType } from '../../../../@types/type'
import { color } from '../../../ultis/Array'
import { ImageFrame } from '../../../theme/svgs'
import ImageResizer from '@bam.tech/react-native-image-resizer'

type EditFrameProps = {
  t: Function
  setShowEditFrame: (value: boolean) => void
  setFrameImage: (value: FileImageType | undefined) => void
  image: string
}

export const EditFrame = ({
  t,
  setShowEditFrame,
  setFrameImage,
  image,
}: EditFrameProps) => {
  const textFrameRef = useRef<string>('')
  const [text, setText] = useState<string>('')
  const [frameColor, setFrameColor] = useState<string>(color?.[0]?.value)
  const viewShotRef = useRef(null)

  const handleSave = async () => {
    const frameImage = await viewShotRef.current?.capture?.()
    if (frameImage) {
      ImageResizer.createResizedImage(
        frameImage,
        400,
        400,
        'PNG',
        100,
        0,
        null,
        false
      ).then((response) => {
        setFrameImage({
          fileName: frameImage?.split('/')?.pop(),
          type: 'image/png',
          ...response,
        })
      })
      setShowEditFrame(false)
    }
  }

  return (
    <SafeAreaViewCustom styleView={styles.container}>
      <HeaderProfileSetting
        t={t}
        onPressBack={() => setShowEditFrame(false)}
        fill={Colors.white}
        titleColor={Colors.white}
        title="profileSetting.revealAvatar"
        onPressSave={handleSave}
      />
      <VStack pt="5" space="5">
        <ViewShot
          ref={viewShotRef}
          options={{
            fileName: 'userAvatar',
            format: 'png',
          }}
          style={styles.viewshot}
        >
          <ImageFrame
            image={
              <Image
                source={{
                  uri: image,
                }}
                style={{
                  width: 240,
                  height: 240,
                  marginTop: 30,
                  marginLeft: 30,
                }}
                borderRadius={120}
              />
            }
            text={text.trim()}
            color={frameColor}
          />
        </ViewShot>
        <VStack px="4" space="2">
          <HStack justifyContent="space-between" alignItems="center">
            <Text size={20} font="montserrat-medium" color={Colors.white}>
              {t('profileSetting.addText')}
            </Text>
            <TouchableOpacity
              style={styles.buttonApply}
              onPress={() => {
                Keyboard.dismiss()
                setText(textFrameRef.current)
              }}
            >
              <Text font="montserrat-medium" color={Colors.white}>
                {t('button.apply')}
              </Text>
            </TouchableOpacity>
          </HStack>
          <Input
            onChangeText={(text) => {
              textFrameRef.current = text
            }}
            focusOutlineColor={Colors.grey600}
            bgColor="transparent"
            color={Colors.white}
            borderColor={Colors.grey600}
            maxLength={40}
            h={50 * scaleH}
          />
        </VStack>
        <VStack px="4" space="2">
          <Text size={20} font="montserrat-medium" color={Colors.white}>
            {t('profileSetting.addColor')}
          </Text>
          <Flex
            wrap="wrap"
            flexDirection="row"
            style={{ columnGap: 20 * scaleH, rowGap: 20 * scaleH }}
          >
            {color.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={{ ...styles.frameColor, backgroundColor: item?.value }}
                onPress={() => setFrameColor(item?.value)}
              />
            ))}
          </Flex>
        </VStack>
      </VStack>
    </SafeAreaViewCustom>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.text,
    position: 'absolute',
    zIndex: 100,
    height: height_screen,
    width: width_screen,
    marginTop: Platform.select({
      ios: (handleCheckOfOldDevice() ? 25 : 60) * scaleH,
      android: 0,
    }),
  },
  viewshot: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 300,
    overflow: 'hidden',
  },
  buttonApply: {
    paddingHorizontal: 10 * scaleH,
    paddingVertical: 5 * scaleH,
    backgroundColor: Colors.green1000,
    width: 80 * scaleW,
    justifyContent: 'center',
    alignItems: 'center',
  },
  frameColor: {
    width: 40,
    height: 40,
    borderRadius: 10 * scaleH,
  },
})
