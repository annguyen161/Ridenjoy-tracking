import { TouchableOpacity } from 'react-native'
import { HStack, VStack } from 'native-base'
import { Button, Text } from '../../../components'
import { OrderType } from '../../../../@types/type'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { ItemCheckout } from './ItemCheckout'
import { HandlePressPayProps } from '../MyOrderScreen'
import { OrderStatus } from '../../../ultis/constantUtil'

type ItemOrderProps = {
  t: Function
  orderInfo: OrderType
  onPress: (value: string) => void
  onPressToPay?: (value: HandlePressPayProps) => void
  orderStatus:
    | (typeof OrderStatus)['ORDER_PLACED']
    | (typeof OrderStatus)['ORDER_PAID']
    | (typeof OrderStatus)['TO_RECEIVE']
    | (typeof OrderStatus)['FAILED']
    | (typeof OrderStatus)['CANCEL']
}
export const ItemOrder = ({
  t,
  orderInfo,
  onPress,
  onPressToPay,
  orderStatus,
}: ItemOrderProps) => {
  return (
    <TouchableOpacity onPress={() => onPress(orderInfo?.id)}>
      <VStack bgColor={Colors.white} borderRadius={20 * scaleH} p="5" space="3">
        <Text font="montserrat-medium" color={Colors.textGray}>
          {t('order.orderNo')} {orderInfo?.id}
        </Text>
        <VStack space="2.5">
          {orderInfo?.items?.map((item, index) => (
            <ItemCheckout
              key={index}
              t={t}
              product={{
                ...item.product,
                quantity: item?.quantity,
                variation: item?.variation?.map((attribute) => ({
                  ...attribute,
                  selected_item: attribute?.items?.[0],
                })),
              }}
              divideItem={false}
            />
          ))}
        </VStack>
        {orderStatus === OrderStatus.ORDER_PLACED && (
          <HStack justifyContent="flex-end">
            <Button
              title={t('button.toPay')}
              colorTitle={Colors.red600}
              titleSize={16}
              customContainer={{
                backgroundColor: Colors.transparent,
                borderWidth: 1,
                borderRadius: 12 * scaleH,
                borderColor: Colors.red600,
                width: 95 * scaleW,
                height: 38 * scaleH,
              }}
              onPress={() =>
                onPressToPay?.({
                  orderId: orderInfo?.id,
                  amount: orderInfo?.amount,
                })
              }
            />
          </HStack>
        )}
      </VStack>
    </TouchableOpacity>
  )
}
