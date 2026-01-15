import React from 'react'
import { View, HStack, Image } from 'native-base'
import { Platform, StyleSheet, TouchableOpacity } from 'react-native'
import Video from 'react-native-video'
import { useTranslation } from 'react-i18next'
import { RootStackScreenProps } from '../../../@types/navigation'
import { useTheme } from '../../hooks'
import { SafeAreaViewCustom, Text } from '../../components'
import { scaleW, height_screen, width_screen } from '../../ultis/Dimensions'
import { PersonIcon } from '../../theme/svgs'
import { Colors } from '../../theme/Variables'

const SplashScreen = ({ navigation }: RootStackScreenProps<'Splash'>) => {
  const { Images } = useTheme()
  const { t } = useTranslation()
  const video = require('../../theme/assets/videos/LaunchVideo.mp4')

  return (
    <SafeAreaViewCustom>
      <View style={styles.container}>
        <HStack alignItems={'center'} mt="20" justifyContent="flex-end">
          <TouchableOpacity
            onPress={() => navigation.replace('SignIn')}
            style={{
              backgroundColor: Colors.white,
              paddingVertical: 4,
              paddingHorizontal: 12,
              borderRadius: 20,
              borderColor: Colors.border,
              shadowColor: Colors.text,
              elevation: 10,
              shadowOffset: { width: -2, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 3,
            }}
          >
            <Text color={Colors.text} font="bold" size={18}>
              {t('intro.login')}
            </Text>
          </TouchableOpacity>
        </HStack>
        <Text font="montserrat-medium" color={Colors.white} right size={18}>
          {t('intro.alreadyHaveAnAccount')}
        </Text>

        <Image source={Images.logo.auth} resizeMode="contain" />

        <View style={styles.bottom}>
          <Text font="montserrat-medium" style={styles.introText}>
            {t('intro.welcome_text')}
          </Text>

          <TouchableOpacity
            style={styles.buttonRidenjoy}
            onPress={() => navigation.replace('SignUp')}
          >
            <PersonIcon />
            <View width={3} />
            <Text font="bold" color="#171717" size={20}>
              {t('intro.registerNow')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <Video
        source={video}
        style={styles.backgroundVideo}
        repeat
        resizeMode="cover"
      />
    </SafeAreaViewCustom>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  backgroundVideo: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  container: {
    position: 'absolute',
    zIndex: 10,
    height: height_screen,
    width: width_screen - 40,
    left: 20,
  },
  bottom: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 60 : 30,
  },
  introText: {
    color: '#fff',
    fontSize: 16,
    maxWidth: 350 * scaleW,
  },
  buttonRidenjoy: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    width: 200,
    borderRadius: 20,
    padding: 8,
    backgroundColor: '#ffffff',
    marginTop: 10,
  },
})
