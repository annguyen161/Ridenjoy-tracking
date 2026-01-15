import { useMemo, useRef, useState } from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { Center, VStack } from 'native-base'
import { SwipeListView } from 'react-native-swipe-list-view'
import { RootStackScreenProps } from '../../../@types/navigation'
import { Button, SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from '../Profile/components/HeaderProfileSetting'
import { scaleH, scaleW, width_screen } from '../../ultis/Dimensions'
import { cartSelector } from '../../store/selector/CartSelector'
import { ItemCart } from './components/ItemCart'
import { removeProduct } from '../../store/cart'
import { DeleteIcon } from '../../theme/svgs'
import { ModalRemoveFromCart } from './components/ModalRemoveFromCart'

const MyCartScreen = ({ navigation }: RootStackScreenProps<'MyCart'>) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const productInCart = useSelector(cartSelector)?.productInCart
  const [openModalConfirm, setOpenModalConfirm] = useState<boolean>(false)
  const removeProductIdRef = useRef<string>('')
  const productClassification = useMemo(() => {
    let listShopId: string[] = []

    productInCart?.forEach((item) => {
      if (!listShopId?.includes(item?.shop?.id)) {
        listShopId = [...listShopId, item?.shop?.id]
      }
    })

    const formatShopData = listShopId?.map((item) => ({
      shopId: item,
      products: [],
    }))

    return formatShopData?.map((item) => ({
      ...item,
      products: productInCart?.filter(
        (record) => record?.shop?.id === item?.shopId
      ),
    }))
  }, [productInCart])

  const handleRemoveFromCart = () => {
    dispatch(
      removeProduct({
        productIdList: [removeProductIdRef.current],
      })
    )
    setOpenModalConfirm(false)
  }

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        t={t}
        title="cart.cart"
        onPressBack={navigation.goBack}
        hideButton
        borderBottomWidth={1}
      />
      <ScrollView
        px="0"
        bgColor={Colors.white}
        contentContainerStyle={{ paddingTop: 20 * scaleH }}
      >
        {productClassification?.map((item, index) => (
          <VStack key={index} bgColor={Colors.white} px="4" pb={20 * scaleH}>
            <Text size={20} font="montserrat-bold" color={Colors.text}>
              {item?.products?.[0]?.shop?.shop_name}
            </Text>
            <SwipeListView
              useFlatList
              data={item?.products}
              contentContainerStyle={{
                gap: 20,
                paddingTop: 20 * scaleH,
              }}
              keyExtractor={(item) => item?.tempId}
              renderItem={(data) => (
                <ItemCart
                  productInfo={data?.item}
                  t={t}
                  shopIdExist={
                    productInCart?.find((item) => item?.selected)?.shop?.id
                  }
                />
              )}
              renderHiddenItem={(data) => (
                <TouchableOpacity
                  style={{
                    height: '100%',
                    position: 'absolute',
                    right: 0,
                  }}
                  onPress={() => {
                    removeProductIdRef.current = data?.item?.tempId
                    setOpenModalConfirm(true)
                  }}
                >
                  <Center
                    w="16"
                    h="full"
                    bgColor={Colors.pink500}
                    borderTopLeftRadius={5}
                    borderBottomLeftRadius={5}
                  >
                    <DeleteIcon />
                  </Center>
                </TouchableOpacity>
              )}
              rightOpenValue={-65}
              disableRightSwipe={true}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
            />
          </VStack>
        ))}
      </ScrollView>
      {Boolean(productInCart?.filter((item) => item?.selected)?.length) && (
        <Button
          title={t('order.checkout')}
          colorTitle={Colors.white}
          customContainer={styles.buttonStyle}
          onPress={() =>
            navigation.navigate('Checkout', {
              cart: productInCart?.filter((item) => item?.selected),
              fromCart: true,
            })
          }
        />
      )}
      {openModalConfirm && (
        <ModalRemoveFromCart
          open
          t={t}
          onClose={() => setOpenModalConfirm(false)}
          onOk={handleRemoveFromCart}
        />
      )}
    </SafeAreaViewCustom>
  )
}

export default MyCartScreen

const styles = StyleSheet.create({
  buttonStyle: {
    backgroundColor: Colors.text,
    borderRadius: 30 * scaleW,
    marginHorizontal: 20,
    width: width_screen - 40,
    height: 60 * scaleH,
    marginVertical: 20 * scaleH,
  },
})
