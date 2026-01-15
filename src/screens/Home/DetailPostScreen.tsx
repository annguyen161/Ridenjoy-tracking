import { TouchableOpacity } from 'react-native'
import { Box, HStack, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import FastImage from 'react-native-fast-image'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { GoBack } from '../../theme/svgs'
import { RootStackScreenProps } from '../../../@types/navigation'
import { scaleH, width_screen } from '../../ultis/Dimensions'

export type SourceImageType = { h: number; w: number; uri: string }

const DetailPostScreen = ({
  route,
  navigation,
}: RootStackScreenProps<'DetailPost'>) => {
  const { t } = useTranslation()

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <TouchableOpacity onPress={navigation.goBack}>
        <HStack p="5" space={3} alignItems="center">
          <GoBack />
          <Text size={22} font="montserrat-bold" color={Colors.text}>
            {t('home.media')}
          </Text>
        </HStack>
      </TouchableOpacity>
      <ScrollView px="0">
        <VStack space="5">
          {route?.params?.images?.map((item, index) => (
            <Box
              key={index}
              pb="5"
              borderBottomWidth={1}
              borderColor={Colors.grey800}
            >
              <FastImage
                source={{
                  uri: item?.uri,
                  cache: FastImage.cacheControl.immutable,
                }}
                style={{
                  width: '100%',
                  height: (item?.h * width_screen) / item?.w || 500 * scaleH,
                }}
                resizeMode={FastImage.resizeMode.contain}
              />
            </Box>
          ))}
        </VStack>
      </ScrollView>
    </SafeAreaViewCustom>
  )
}

export default DetailPostScreen
