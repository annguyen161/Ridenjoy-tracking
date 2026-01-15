import { Image, StyleSheet, TouchableOpacity } from 'react-native'
import { Flex, HStack, Pressable, Skeleton, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { useDetailShopQuery } from '../../services/modules/enjoy'
import { Colors } from '../../theme/Variables'
import { CartIcon, GoBack } from '../../theme/svgs'
import { scaleH, scaleW, width_screen } from '../../ultis/Dimensions'
import { ItemProduct } from './components/ItemProduct'

const DetailShopScreen = ({
  route,
  navigation,
}: RootStackScreenProps<'DetailShop'>) => {
  const { data: dataDetailShop, isFetching } = useDetailShopQuery(
    route?.params?.shopId
  )
  const { t } = useTranslation()

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <ScrollView contentContainerStyle={{ gap: 20 * scaleH }}>
        <TouchableOpacity
          onPress={navigation.goBack}
          style={{ width: 150 * scaleW }}
        >
          <HStack space="5" alignItems="center" pt="2.5">
            <GoBack />
            <Text size={20} font="montserrat-bold" color={Colors.text}>
              {t('enjoy.jShop')}
            </Text>
          </HStack>
        </TouchableOpacity>
        {isFetching ? (
          <Skeleton w="100%" h={260 * scaleH} borderRadius={0} />
        ) : (
          <Image
            source={{ uri: dataDetailShop?.content?.images?.[0] }}
            style={{ width: '100%', height: 260 * scaleH }}
          />
        )}
        {isFetching ? (
          <Skeleton w={200 * scaleW} h={25 * scaleH} />
        ) : (
          <Text size={20} font="montserrat-bold" color={Colors.text} uppercase>
            {dataDetailShop?.content?.shop_name}
          </Text>
        )}
        <Flex
          flexWrap="wrap"
          flexDirection="row"
          justifyContent="space-between"
          pb={20}
        >
          {isFetching
            ? Array.from({ length: 4 }).map((_, index) => (
                <VStack key={index} w={width_screen / 2 - 24} space={1} pb={5}>
                  <Skeleton w="100%" h={175 * scaleH} />
                  <Skeleton w={150 * scaleW} h={20 * scaleH} />
                  <Skeleton w={150 * scaleW} h={20 * scaleH} />
                </VStack>
              ))
            : dataDetailShop?.content?.products?.map((item, index) => (
                <ItemProduct
                  key={index}
                  t={t}
                  productInfo={item}
                  onPressProduct={() =>
                    navigation.navigate('DetailProduct', {
                      productId: item?.id,
                    })
                  }
                />
              ))}
        </Flex>
      </ScrollView>
      <Pressable
        style={styles.cartButton}
        shadow={3}
        onPress={() => navigation.navigate('MyCart')}
      >
        <CartIcon />
      </Pressable>
    </SafeAreaViewCustom>
  )
}

export default DetailShopScreen

const styles = StyleSheet.create({
  cartButton: {
    position: 'absolute',
    bottom: 50 * scaleH,
    left: 16,
    borderRadius: 30 * scaleH,
    width: 60 * scaleH,
    height: 60 * scaleH,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
