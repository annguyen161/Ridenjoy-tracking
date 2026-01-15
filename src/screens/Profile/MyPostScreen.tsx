import { Center, VStack } from 'native-base'
import React, { useCallback, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, RefreshControl } from 'react-native'
import { useSelector } from 'react-redux'
import { PostHome } from '../Home/components/PostHome'
import { accountSelector } from '../../store/selector/AccountSelector'
import { RootStackScreenProps } from '../../../@types/navigation'
import {
  useDeleteMyPostMutation,
  useMyPostQuery,
} from '../../services/modules/profile'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { useTranslation } from 'react-i18next'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import { Colors } from '../../theme/Variables'
import { height_screen, width_screen } from '../../ultis/Dimensions'

export enum TypeComment {
  Popular,
  Lastest,
}

const MyPostScreen = ({
  route,
  navigation,
}: RootStackScreenProps<'MyPost'>) => {
  const account = useSelector(accountSelector)
  const { t } = useTranslation()
  const { data: posts, refetch, isLoading } = useMyPostQuery()
  const [deletePost, deletePostResult] = useDeleteMyPostMutation()

  const onRefresh = useCallback(() => {
    refetch()
  }, [])

  if (isLoading)
    return (
      <Center flex={1}>
        <ActivityIndicator size="large" />
      </Center>
    )

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      {deletePostResult?.isLoading && (
        <Center
          position="absolute"
          width={width_screen}
          height={height_screen}
          bgColor={'rgba(0,0,0,.3)'}
          zIndex={200}
          bottom="0"
        >
          <ActivityIndicator size={'large'} color={Colors.white} />
        </Center>
      )}
      <>
        <HeaderProfileSetting
          hideButton
          t={t}
          title="profile.myPost"
          onPressBack={() => navigation.goBack()}
        />
        {!isLoading && posts?.content?.length === 0 ? (
          <Center flex={1}>
            <Text color={Colors.text} font="montserrat-medium">
              {t('home.emptyPost')}
            </Text>
          </Center>
        ) : (
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={isLoading} onRefresh={onRefresh} />
            }
            bgColor={Colors.bgGray}
          >
            <VStack mt="5" space="5" mb="12">
              {posts?.content?.map((item) => (
                <PostHome
                  key={item?.id}
                  post={item}
                  t={t}
                  editable
                  handleDeletePost={() => deletePost({ id: item?.id })}
                  navigation={navigation}
                />
              ))}
            </VStack>
          </ScrollView>
        )}
      </>
    </SafeAreaViewCustom>
  )
}

export default MyPostScreen
