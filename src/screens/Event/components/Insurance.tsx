import React from 'react'
import { Platform, StyleSheet } from 'react-native'
import { Box, Center, HStack } from 'native-base'
import RenderHTML from 'react-native-render-html'
import {
  Button,
  ScrollView,
  Text,
} from '../../../components'
import { Colors } from '../../../theme/Variables'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../../ultis/Dimensions'

type InsuranceProps = {
  data: string
  t: Function
  onPress: () => void
}

export const Insurance = ({ data, t, onPress }: InsuranceProps) => {
  return (
    <Box style={styles.containerView}>
      <HStack
        justifyContent="center"
        alignItems="center"
        px="5"
        pb="5"
        pt={((Platform.OS === 'ios' && !handleCheckOfOldDevice()) ? 60 : 40) * scaleH}
      >
        <Text size={24} font="montserrat-bold" color={Colors.text}>
          {t('challengeForm.insurance')}
        </Text>
      </HStack>
      <ScrollView bgColor={Colors.bgGray}>
        <RenderHTML contentWidth={width_screen} source={{ html: data }} />
        <Center
          pb="5"
          w={width_screen - 36}
        >
          <Button
            title={t('button.continue').toUpperCase()}
            colorTitle={Colors.white}
            customContainer={{
              backgroundColor: Colors.green1000,
              borderRadius: 27 * scaleW,
              shadowColor: Colors.text,
              elevation: 5,
              shadowOffset: { width: -2, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 3,
            }}
            onPress={onPress}
          />
        </Center>
      </ScrollView>
    </Box>
  )
}

const styles = StyleSheet.create({
  containerView: {
    backgroundColor: Colors.white,
    position: 'absolute',
    width: width_screen,
    height: height_screen,
  },
})
