import { Box, Center } from 'native-base'
import React from 'react'
import { Colors } from '../../../theme/Variables'
import Text from '../../../components/Text/Text'
import { scaleH } from '../../../ultis/Dimensions'

type BannerSOSProps = {
  t: Function
}

export const BannerSOS = ({ t }: BannerSOSProps) => {
  return (
    <Box
      borderRadius="xl"
      backgroundColor={Colors.white}
      p="1"
      position="absolute"
      top={95 * scaleH}
      zIndex={1000}
      alignSelf="center"
    >
      <Center backgroundColor={Colors.red1000} px="6" pb="4" pt="2">
        <Text color={Colors.white} size={26} font="montserrat-bold" uppercase>
          {t('ride.sosAhead')}
        </Text>
        <Text color={Colors.white} font="montserrat-bold" uppercase>
          {t('ride.assistanceNeeded')}
        </Text>
      </Center>
    </Box>
  )
}
