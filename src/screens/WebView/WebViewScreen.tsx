import { SafeAreaView, StyleSheet, TouchableOpacity } from 'react-native'
import { WebView as RNWebview } from 'react-native-webview'
import { useTranslation } from 'react-i18next'
import { RootStackScreenProps } from '../../../@types/navigation'
import { GoBack } from '../../theme/svgs'
import { Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { scaleH, scaleW } from '../../ultis/Dimensions'

const WebViewScreen = ({
  route,
  navigation,
}: RootStackScreenProps<'WebView'>) => {
  const { t } = useTranslation()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <TouchableOpacity style={styles.buttonBack} onPress={navigation.goBack}>
        <GoBack />
        <Text size={18} font="montserrat-bold" color={Colors.text}>
          {t('button.back')}
        </Text>
      </TouchableOpacity>
      <RNWebview source={{ uri: route?.params?.link }} style={{ flex: 1 }} />
    </SafeAreaView>
  )
}

export default WebViewScreen

const styles = StyleSheet.create({
  buttonBack: {
    width: 200 * scaleW,
    paddingBottom: 10 * scaleH,
    paddingLeft: 16 * scaleW,
    gap: 12,
    alignItems: 'center',
    flexDirection: 'row',
  },
})
