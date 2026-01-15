import { memo } from 'react'
import { Image, Platform, Pressable, StyleSheet, View } from 'react-native'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { GoBackFilled } from '../../../theme/svgs'
import { Colors } from '../../../theme/Variables'
import { Text } from '../../../components'
import { UserDetail } from '../../../../@types/type'
import { StackNavigationProp } from '@react-navigation/stack'
import { RootStackParamList } from '../../../../@types/navigation'

type HeaderCollectPointProps = {
  showGoBack: boolean
  title: string
  description: string
  account: UserDetail
  navigation: StackNavigationProp<RootStackParamList, 'CollectPoint', undefined>
}
export const HeaderCollectPoint = memo(
  ({
    showGoBack,
    account,
    navigation,
    title,
    description,
  }: HeaderCollectPointProps) => {
    return (
      <View
        style={[
          styles.container,
          { top: (Platform.OS === 'ios' ? 105 : 95) * scaleH },
        ]}
      >
        {showGoBack && (
          <Pressable
            style={{ zIndex: 1000000 }}
            onPress={() => {
              navigation.pop(2)
            }}
          >
            <GoBackFilled />
          </Pressable>
        )}
        <View style={styles.HStack}>
          <Image
            source={{ uri: account?.profile_image }}
            style={{ width: 34, height: 34 }}
            borderRadius={17}
          />
          <View>
            <Text color={Colors.text} maxWidth={280 * scaleW} numberOfLines={1}>
              {title}
            </Text>
            <Text
              size={14}
              color={Colors.textDescCollectedPoint}
              maxWidth={280 * scaleW}
              numberOfLines={1}
            >
              {description}
            </Text>
          </View>
        </View>
      </View>
    )
  }
)

const styles = StyleSheet.create({
  HStack: {
    flexDirection: 'row',
    backgroundColor: Colors.bgSpinnerLight,
    paddingVertical: 10 * scaleH,
    paddingHorizontal: 12 * scaleW,
    borderRadius: 10 * scaleW,
    gap: 6 * scaleH,
    width: 340 * scaleW,
  },
  container: {
    flexDirection: 'row',
    position: 'absolute',
    left: 10,
    gap: 10 * scaleW,
    alignItems: 'center',
    width: '100%',
  },
})
