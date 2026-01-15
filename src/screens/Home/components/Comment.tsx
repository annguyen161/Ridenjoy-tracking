import { Image, TouchableOpacity } from 'react-native'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { VStack, HStack, Box } from 'native-base'
import { scaleH } from '../../../ultis/Dimensions'
import { Colors } from '../../../theme/Variables'
import {
  calculateTimeAgo,
  calculateTimeAgoStandfor,
} from '../../../ultis/DateUtils'
import { HeartIcon } from '../../../theme/svgs'
import { Text } from '../../../components'
import { useTranslation } from 'react-i18next'
import {
  PostComment,
  useToggleLikeCommentMutation,
} from '../../../services/modules/discover'
import { Reaction } from './PostHome'
import { useSelector } from 'react-redux'
import { accountSelector } from '../../../store/selector/AccountSelector'

export type CommentProps = {
  item: PostComment
  postLoading: boolean
  index: number
  setListComment: Dispatch<
    SetStateAction<{ list: PostComment[]; type: TypeComment }>
  >
  listComment: {
    list: PostComment[]
    type: TypeComment
  }
}

export enum TypeComment {
  Popular,
  Lastest,
}

export const Comment = ({
  item,
  index,
  postLoading,
  setListComment,
  listComment,
}: CommentProps) => {
  const { t } = useTranslation()
  const [toggleLike, toggleLikeResult] = useToggleLikeCommentMutation()
  // const [liked, setLiked] = useState<Reaction | undefined>(item?.is_like)
  const [previousLiked, setPreviousLiked] = useState<string>()
  const account = useSelector(accountSelector)

  useEffect(() => {
    if (toggleLikeResult?.isError) {
      setListComment({
        ...listComment,
        list: listComment?.list?.map((listItem) =>
          listItem?.id === previousLiked
            ? {
                ...listItem,
                is_like: !listItem?.is_like,
                count_like: listItem?.is_like
                  ? (listItem?.count_like as number) - 1
                  : (listItem?.count_like as number) + 1,
              }
            : listItem
        ),
      })
    }
  }, [toggleLikeResult])

  return (
    <HStack
      justifyContent="space-between"
      opacity={index === 0 && postLoading ? 0.5 : 1}
    >
      <HStack space="2" width="70%">
        <Image
          source={{ uri: item?.users?.profile_image }}
          style={{
            height: 48 * scaleH,
            width: 48 * scaleH,
            borderRadius: 24 * scaleH,
          }}
          alt="people"
        />
        <VStack space="2">
          <Box backgroundColor={Colors.grey600} borderRadius="lg" py="1" px="3">
            <Text size={18 * scaleH} font="montserrat-bold" color={Colors.text}>
              {item?.users?.username}
            </Text>
            <Text font="montserrat-medium" color={Colors.text}>
              {item?.content}
            </Text>
          </Box>
          <HStack space="3">
            <Text size={12} font="montserrat-medium">
              {t(calculateTimeAgo(item?.created_at)?.unit, {
                count: calculateTimeAgo(item?.created_at)?.time,
              })}
            </Text>
            {/* <TouchableOpacity>
              <Text size={12} font="montserrat-medium">
                {t('home.reply')}
              </Text>
            </TouchableOpacity> */}
          </HStack>
        </VStack>
      </HStack>
      <TouchableOpacity
        style={{ alignSelf: 'flex-start' }}
        disabled={!account?.loggedIn}
        onPress={() => {
          // setLiked(!liked)
          setPreviousLiked(item?.id)
          setListComment({
            ...listComment,
            list: listComment?.list?.map((listItem) =>
              listItem?.id === item?.id
                ? {
                    ...listItem,
                    is_like: !listItem?.is_like,
                    count_like: listItem?.is_like
                      ? (listItem?.count_like as number) - 1
                      : (listItem?.count_like as number) + 1,
                  }
                : listItem
            ),
          })
          toggleLike({
            is_like: item?.is_like ? Reaction.Unlike : Reaction.Like,
            id: item?.id,
          })
        }}
      >
        <HStack>
          <HeartIcon fill={item?.is_like ? Colors.red1000 : Colors.black} />
          <Text color={Colors.text} font="montserrat-medium">
            {item?.count_like}
          </Text>
        </HStack>
      </TouchableOpacity>
    </HStack>
  )
}
