import { Box, Center, CloseIcon, HStack, View } from 'native-base'
import { Image, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Colors } from '../../../theme/Variables'
import Text from '../../../components/Text/Text'
import { ListReportType } from '../../../services/modules/ride'
import { scaleH, scaleW } from '../../../ultis/Dimensions'

type BannerReportProps = {
  t: Function
  reportData: ListReportType
  onClose: () => void
}

export const BannerReport = ({ t, reportData, onClose }: BannerReportProps) => {
  const [isVisible, setIsVisible] = useState(true)

  const handleClose = () => {
    setIsVisible(false)
    onClose()
  }

  if (!isVisible) return null

  return (
    <Box
      borderRadius="xl"
      backgroundColor={Colors.white}
      p="1"
      position="absolute"
      top={110 * scaleH}
      zIndex={1000}
      alignSelf="center"
    >
      <Center backgroundColor={Colors.warning} px="6" py="2">
        <HStack width={230 * scaleW} justifyContent="space-between" space="2.5">
          <Image
            source={{ uri: reportData?.titles?.icon }}
            style={{ width: 70, height: 70 }}
          />
          <Text
            color={Colors.white}
            size={20}
            font="montserrat-bold"
            uppercase
            center
          >
            {reportData?.titles?.name?.split(' ')?.[0]}
            {'\n'}
            {reportData?.titles?.name?.split(' ')?.[1]}
            {'\n'}
            {t('ride.reportAhead')}
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: Colors.white,
              padding: 2,
              borderRadius: 100,
              position: 'absolute',
              top: -20 * scaleH,
              right: -40 * scaleH,
            }}
            onPress={handleClose}
          >
            <CloseIcon fill={Colors.red600} />
          </TouchableOpacity>
        </HStack>
      </Center>
    </Box>
  )
}
