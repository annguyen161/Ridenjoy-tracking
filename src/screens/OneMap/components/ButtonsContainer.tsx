import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { memo } from 'react'
import { handleCheckOfOldDevice, scaleH } from '../../../ultis/Dimensions'
import { DirectionIcon } from '../../../theme/svgs'
import { iconOneMap } from '../../../ultis/constantUtil'
import { useTheme } from '../../../hooks'
import FastImage from 'react-native-fast-image'
import { Colors } from '../../../theme/Variables'

type ButtonsContainerProps = {
  showModalRun: boolean
  handlePressSos: () => void
  onPressShareMoment: () => void
  reportBottomSheetRef: () => void
  onPressMyPosition: () => void
  collectPoint?: boolean
}

export const ButtonsContainer = memo(
  ({
    showModalRun,
    handlePressSos,
    onPressShareMoment,
    reportBottomSheetRef,
    onPressMyPosition,
    collectPoint,
  }: ButtonsContainerProps) => {
    const { Images } = useTheme()

    return (
      <>
        <View
          style={[
            styles.container,
            {
              bottom:
                (collectPoint
                  ? showModalRun
                    ? 255
                    : 235
                  : showModalRun
                  ? handleCheckOfOldDevice()
                    ? 220
                    : 245
                  : 235) * scaleH,
            },
          ]}
        >
          {showModalRun && (
            <TouchableOpacity onPress={handlePressSos}>
              <View
                style={[styles.button, styles.buttonSOS, { borderWidth: 1.5 }]}
              >
                <Image
                  source={Images.button.sos}
                  style={{ width: 40 * scaleH, height: 40 * scaleH }}
                />
              </View>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={onPressShareMoment}>
            <View
              style={[styles.button, styles.buttonCamera, { borderWidth: 1.5 }]}
            >
              <Image
                source={Images.button.uploadMoment}
                style={{ width: 40 * scaleH, height: 40 * scaleH }}
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => reportBottomSheetRef()}>
            <View
              style={[styles.button, styles.buttonReport, { borderWidth: 1.5 }]}
            >
              <Image
                source={Images.button.report}
                style={{ width: 40 * scaleH, height: 40 * scaleH }}
              />
            </View>
          </TouchableOpacity>
        </View>
        <View
          style={[
            styles.containerLeft,
            {
              bottom:
                (collectPoint
                  ? showModalRun
                    ? 255
                    : 235
                  : showModalRun
                  ? handleCheckOfOldDevice()
                    ? 220
                    : 245
                  : 235) * scaleH,
            },
          ]}
        >
          <TouchableOpacity onPress={onPressMyPosition}>
            <DirectionIcon />
          </TouchableOpacity>
          {!showModalRun && (
            <View style={[styles.button, styles.buttonIcon]}>
              <FastImage
                source={{
                  uri: iconOneMap,
                  cache: FastImage.cacheControl.immutable,
                }}
                style={{ width: 38 * scaleH, height: 38 * scaleH }}
                resizeMode={FastImage.resizeMode.contain}
              />
            </View>
          )}
        </View>
      </>
    )
  }
)

const styles = StyleSheet.create({
  container: {
    gap: 12,
    position: 'absolute',
    right: 10,
    alignItems: 'flex-end',
    borderRadius: 50,
  },
  containerLeft: {
    gap: 12,
    position: 'absolute',
    left: 10,
    borderRadius: 50,
  },
  button: {
    width: 60 * scaleH,
    height: 60 * scaleH,
    borderRadius: 30 * scaleH,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonSOS: {
    backgroundColor: Colors.red1000,
  },
  buttonCamera: {
    backgroundColor: Colors.pink300,
  },
  buttonReport: {
    backgroundColor: Colors.orange300,
  },
  buttonIcon: {
    backgroundColor: Colors.white,
  },
})
